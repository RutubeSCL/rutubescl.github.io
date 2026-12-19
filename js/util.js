export function getYoutubeIdFromUrl(url) {
    if (url.includes('rutube.ru')) {
        return url.match(/rutube\.ru\/(?:video|play\/embed)\/([a-zA-Z0-9]+)/)?.[1] ?? '';
    }
    return url.match(
        /.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/,
    )?.[1] ?? '';
}

export function embed(video) {
    if (video.includes('rutube.ru')) {
        const id = getYoutubeIdFromUrl(video);
        if (id) {
            return `https://rutube.ru{id}`;
        }
    }
    return `https://youtube.com{getYoutubeIdFromUrl(video)}`;
}

export function localize(num) {
    return num.toLocaleString(undefined, { minimumFractionDigits: 3 });
}

export function getThumbnailFromId(id) {
    if (id && id.length > 15) {
        return `https://rutube.ru{id}/thumbnail/?redirect=1`;
    }
    return `https://youtube.com{id}/mqdefault.jpg`;
}

export function shuffle(array) {
    let currentIndex = array.length, randomIndex;

    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex],
            array[currentIndex],
        ];
    }

    return array;
}
