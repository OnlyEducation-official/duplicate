export function getYouTubeId(input: string): string | null {
    if (!input) return null
    const patterns = [
        /youtu\.be\/([A-Za-z0-9_-]{6,})/,
        /youtube\.com\/watch\?v=([A-Za-z0-9_-]{6,})/,
        /youtube\.com\/shorts\/([A-Za-z0-9_-]{6,})/,
        /youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/,
        /^([A-Za-z0-9_-]{6,})$/,
    ]
    for (const re of patterns) {
        const m = input.match(re)
        if (m?.[1]) return m[1]
    }
    try {
        const url = new URL(input)
        const v = url.searchParams.get("v")
        if (v) return v
    } catch { }
    return null
}
export function toThumbUrl(src: string): { main: string; fallback: string } | null {
    const id = getYouTubeId(src)
    if (!id) return null
    return {
        main: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
        fallback: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    }
}
export function toEmbedUrl(src: string): string | null {
    const id = getYouTubeId(src)
    return id
        ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&modestbranding=1&rel=0`
        : null
}