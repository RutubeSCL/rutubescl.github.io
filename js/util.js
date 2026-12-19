export function embed(video) {
    if (video.includes('rutube.ru')) {
        const match = video.match(/rutube\.ru\/(?:video|play\/embed)\/([a-zA-Z0-9]+)/);
        if (match) {
            return `https://rutube.ru{match[1]}`;
        }
    }
    return `https://www.youtube.com/embed/${getYoutubeIdFromUrl(video)}`;
}

export function localize(num) {
    return num.toLocaleString(undefined, { minimumFractionDigits: 3 });
}

export function getThumbnailFromId(id) {
    if (id && id.length > 15) {
        return `https://rutube.ru{id}/thumbnail/?redirect=1`;
    }
    return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
}
