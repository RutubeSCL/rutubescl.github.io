export function getYoutubeIdFromUrl(url) {
    if (url.includes('rutube.ru')) {
        return url.match(/rutube\.ru\/(?:video|play\/embed)\/([a-zA-Z0-9]+)/)?.[1] ?? '';
    }
    return url.match(
        /.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/,
    )?.[1] ?? '';
}

export function embed(video) {
    const id = getYoutubeIdFromUrl(video);
    if (video.includes('rutube.ru') && id) {
        return ['https://rutube.ru', 'play', 'embed', id].join('/');
    }
    return ['https://www.youtube.com', 'embed', id].join('/');
}

export function localize(num) {
    return num.toLocaleString(undefined, { minimumFractionDigits: 3 });
}

export function getThumbnailFromId(id) {
    if (id && id.length > 15) {
        return ['https://rutube.ru', 'api', 'video', id, 'thumbnail', '?redirect=1'].join('/');
    }
    return ['https://youtube.com', 'vi', id, 'mqdefault.jpg'].join('/');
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
