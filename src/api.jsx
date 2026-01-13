import { useState, useCallback } from 'react'

const API_URL = 'https://newsapi.org/v2'
const API_KEY = import.meta.env.VITE_HABERCIM_API_KEY;

export const useHaberler = () => {
    const [haberler, setHaberler] = useState([])
    const [yukleniyor, setYukleniyor] = useState(false)
    const [hata, setHata] = useState(null)

    const ara = useCallback(async (sorgu, dil = 'tr') => {
        if (!sorgu?.trim()) return

        setYukleniyor(true)
        setHata(null)

        try {
            const endpoint = `${API_URL}/everything?q=${encodeURIComponent(sorgu)}&apiKey=${API_KEY}&language=${dil}&sortBy=publishedAt`

            const yanit = await fetch(endpoint)
            const veri = await yanit.json()

            if (veri.status !== 'ok')
                throw new Error(veri.message)

            setHaberler(veri.articles || [])
        } catch (err) {
            setHata(err.message)
            setHaberler([])
        } finally {
            setYukleniyor(false)
        }
    }, [])

    return { haberler, yukleniyor, hata, ara }
}

export const zamanFormati = (tarih) => {
    if (!tarih) return ''

    const fark = Date.now() - new Date(tarih)
    const dakika = Math.floor(fark / 60000)
    const saat = Math.floor(fark / 3600000)
    const gun = Math.floor(fark / 86400000)

    if (dakika < 60) return `${dakika} dk önce`
    if (saat < 24) return `${saat} saat önce`
    if (gun < 7) return `${gun} gün önce`

    return new Date(tarih).toLocaleDateString('tr-TR')
}
