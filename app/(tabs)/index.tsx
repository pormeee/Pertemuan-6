import { View, Text, FlatList, ActivityIndicator, StyleSheet, SafeAreaView, TextInput, Share, TouchableOpacity } from 'react-native';
import { useState, useCallback } from 'react';
import { useNews } from '../../hooks/useNews';
import { NewsCard } from '../../components/NewsCard';
import { useBookmarks } from '../../hooks/useBookmarks';
import { useNewsSearch } from '../../hooks/useSearch';
import { useTheme } from '../../context/ThemeContext';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#F8FAFC',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    input: {
        backgroundColor: '#fff',
        padding: 10,
        marginBottom: 10,
        borderRadius: 8,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default function HomeScreen() {
    const [query, setQuery] = useState('');
    const [sourceFilter, setSourceFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');

    const { data, isLoading, isError, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useNews('general');
    const { data: searchData } = useNewsSearch(query);
    const { bookmarks, toggleBookmark } = useBookmarks();

    const { theme, toggleTheme } = useTheme();

    const handleShare = async (url: string) => {
    try {
        await Share.share({
            message: url,
        });
        } catch (error) {
        console.log(error);
        }
    };

    // ambil data utama
    const baseArticles = query.length >= 3
        ? searchData?.articles ?? []
        : (data as any)?.pages?.flatMap((p: any) => p.articles) ?? [];

    // filter
    const filteredArticles = baseArticles.filter((item: any) => {
        const matchSource = sourceFilter
            ? item.source?.name?.toLowerCase().includes(sourceFilter.toLowerCase())
            : true;

        const matchDate = dateFilter
            ? item.publishedAt?.startsWith(dateFilter)
            : true;

        return matchSource && matchDate;
    });

    const renderItem = useCallback(({ item }: { item: any }) => (
    <NewsCard
        article={item}
        onPress={() => console.log('detail')}
        onBookmark={() => toggleBookmark(item)}
        isBookmarked={bookmarks.some((b: any) => b.url === item.url)}
        onShare={() => handleShare(item.url)} // 🔥 INI BARU
    />
    ), [bookmarks]);

    if (isLoading) {
    return (
        <View style={[
            styles.center,
            { backgroundColor: theme === 'dark' ? '#0F172A' : '#fff' }
        ]}>
            <ActivityIndicator size="large" />
            <Text style={{ color: theme === 'dark' ? '#fff' : '#000' }}>
                Loading berita...
            </Text>
        </View>
    );
}

    if (isError) {
        return (
            <View style={[
                styles.center,
                { backgroundColor: theme === 'dark' ? '#0F172A' : '#fff' }
            ]}>
                <Text style={{ color: theme === 'dark' ? '#fff' : '#000' }}>
                    Error: {error?.message}
                </Text>
                <Text onPress={() => refetch()}>Coba lagi</Text>
            </View>
        );
    }

    return (
    <SafeAreaView
        style={[
            styles.container,
            { backgroundColor: theme === 'dark' ? '#0F172A' : '#F8FAFC' }
        ]}
    >
        <Text
            style={[
                styles.title,
                { color: theme === 'dark' ? '#fff' : '#000' }
            ]}
        >
            Berita App
        </Text>

        <TouchableOpacity onPress={toggleTheme}>
            <Text style={{ color: 'blue', marginBottom: 10 }}>
            Ganti ke {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </Text>
        </TouchableOpacity>

        {/* 🔍 SEARCH */}
        <TextInput
            placeholder="Cari berita..."
            placeholderTextColor={theme === 'dark' ? '#94A3B8' : '#64748B'}
            value={query}
            onChangeText={setQuery}
            style={[
                styles.input,
                {
                    backgroundColor: theme === 'dark' ? '#1E293B' : '#fff',
                    color: theme === 'dark' ? '#fff' : '#000'
                }
            ]}
        />

        {/* FILTER SOURCE */}
        <TextInput
            placeholder="Filter source (contoh: cnn)"
            placeholderTextColor={theme === 'dark' ? '#94A3B8' : '#64748B'}
            value={sourceFilter}
            onChangeText={setSourceFilter}
            style={[
                styles.input,
                {
                    backgroundColor: theme === 'dark' ? '#1E293B' : '#fff',
                    color: theme === 'dark' ? '#fff' : '#000'
                }
            ]}
        />

        {/* FILTER DATE */}
        <TextInput
            placeholder="Tanggal (YYYY-MM-DD)"
            placeholderTextColor={theme === 'dark' ? '#94A3B8' : '#64748B'}
            value={dateFilter}
            onChangeText={setDateFilter}
            style={[
                styles.input,
                {
                    backgroundColor: theme === 'dark' ? '#1E293B' : '#fff',
                    color: theme === 'dark' ? '#fff' : '#000'
                }
            ]}
        />

        {/* LIST */}
        <FlatList
            data={filteredArticles}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            onEndReached={() => hasNextPage && fetchNextPage()}
            onEndReachedThreshold={0.3}
            ListFooterComponent={
                isFetchingNextPage ? <ActivityIndicator /> : null
            }
        />
    </SafeAreaView>
)};