import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/150';

interface NewsCardProps {
    article: any;
    onPress: () => void;
    onBookmark: () => void;
    isBookmarked: boolean;
    onShare: () => void;
}


export function NewsCard({ article, onPress, onBookmark, isBookmarked, onShare }: NewsCardProps) {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.8}
        >
        
        
            <Image
                source={{ uri: article.urlToImage ?? PLACEHOLDER_IMAGE }}
                style={styles.image}
            />

            <View style={styles.content}>
                <View style={styles.sourceBadge}>
                    <Text style={styles.source}>{article.source?.name}</Text>
                    <Text style={styles.date}>
                        {new Date(article.publishedAt).toLocaleDateString()}
                    </Text>
                </View>

                <Text style={styles.title} numberOfLines={2}>
                    {article.title}
                </Text>

                <Text style={styles.description} numberOfLines={3}>
                    {article.description}
                </Text>
            </View>

            <TouchableOpacity style={styles.bookmarkBtn} onPress={onBookmark}>
                <Ionicons
                    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={20}
                    color={isBookmarked ? '#0891B2' : '#94A3B8'}
                />
            </TouchableOpacity>

            <TouchableOpacity onPress={onShare}>
            <Text style={{ color: '#3B82F6', marginTop: 6 }}>
            Share
            </Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 12,
        overflow: 'hidden',
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 180,
    },
    content: {
        padding: 12,
    },
    sourceBadge: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    source: {
        fontSize: 12,
        color: '#0891B2',
        fontWeight: '600',
    },
    date: {
        fontSize: 12,
        color: '#64748B',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    description: {
        fontSize: 14,
        color: '#475569',
    },
    bookmarkBtn: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#fff',
        padding: 6,
        borderRadius: 20,
        elevation: 2,
    },
});