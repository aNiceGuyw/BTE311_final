import { useState, useMemo } from 'react'
import { useHaberler } from './api.jsx'
import { HaberKarti } from './HaberKarti.jsx'
import './stil.css'

export default function App() {
    const [sorgu, setSorgu] = useState('')
    const [aramaSorgusu, setAramaSorgusu] = useState('')
    const [dil, setDil] = useState('tr')
    const { haberler, yukleniyor, hata, ara } = useHaberler()

    const [tarihSirala, setTarihSirala] = useState('yeni')
    const [resimFiltre, setResimFiltre] = useState('hepsi')
    const [baslikSirala, setBaslikSirala] = useState('yok')

    const formGonder = (e) => {
        e.preventDefault()
        if (!sorgu.trim()) return
        setAramaSorgusu(sorgu)
        ara(sorgu, dil)
    }

    const filtrelenmisHaberler = useMemo(() => {
        let sonuc = [...haberler]

        if (resimFiltre === 'resimli') {
            sonuc = sonuc.filter(h => h.urlToImage)
        } else if (resimFiltre === 'resimsiz') {
            sonuc = sonuc.filter(h => !h.urlToImage)
        }

        if (tarihSirala === 'yeni') {
            sonuc.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
        } else if (tarihSirala === 'eski') {
            sonuc.sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt))
        }

        if (baslikSirala === 'kisa') {
            sonuc.sort((a, b) => (a.title?.length || 0) - (b.title?.length || 0))
        } else if (baslikSirala === 'uzun') {
            sonuc.sort((a, b) => (b.title?.length || 0) - (a.title?.length || 0))
        }

        return sonuc
    }, [haberler, tarihSirala, resimFiltre, baslikSirala])

    return (
        <div className="konteyner">
            <header>
                <div className="logo">H</div>
                <h1>Habercim</h1>
                <p>Dünya genelinden en güncel haberler</p>
            </header>

            <form onSubmit={formGonder} className="arama">
                <input
                    type="text"
                    value={sorgu}
                    onChange={(e) => setSorgu(e.target.value)}
                    placeholder="Haber ara..."
                />
                <select value={dil} onChange={(e) => setDil(e.target.value)} className="dil-secici">
                    <option value="tr">TR</option>
                    <option value="en">EN</option>
                </select>
                <button type="submit" disabled={yukleniyor}>
                    {yukleniyor ? 'Aranıyor...' : 'Ara'}
                </button>
            </form>

            {haberler.length > 0 && (
                <div className="filtreler">
                    <select value={tarihSirala} onChange={(e) => setTarihSirala(e.target.value)}>
                        <option value="yeni">Tarih: Yeniden Eskiye</option>
                        <option value="eski">Tarih: Eskiden Yeniye</option>
                    </select>

                    <select value={resimFiltre} onChange={(e) => setResimFiltre(e.target.value)}>
                        <option value="hepsi">Resim: Tümü</option>
                        <option value="resimli">Sadece Resimli</option>
                        <option value="resimsiz">Sadece Resimsiz</option>
                    </select>

                    <select value={baslikSirala} onChange={(e) => setBaslikSirala(e.target.value)}>
                        <option value="yok">Başlık: Sıralama Yok</option>
                        <option value="kisa">Başlık: Kısadan Uzuna</option>
                        <option value="uzun">Başlık: Uzundan Kısaya</option>
                    </select>
                </div>
            )}

            <main>
                {yukleniyor && (
                    <div className="durum">
                        <div className="yukleyici" />
                        <p>Haberler yükleniyor...</p>
                    </div>
                )}

                {hata && <div className="hata">{hata}</div>}

                {!yukleniyor && !hata && haberler.length === 0 && (
                    <div className="bos">
                        <span>🌍</span>
                        <h2>Haberleri Keşfedin</h2>
                        <p>Aramak için yukarıdaki kutuyu kullanın</p>
                    </div>
                )}

                {filtrelenmisHaberler.length > 0 && (
                    <>
                        <div className="istatistik">
                            <span><strong>{filtrelenmisHaberler.length}</strong> haber </span>
                            <span>"{aramaSorgusu}"</span>
                        </div>
                        <div className="grid">
                            {filtrelenmisHaberler.map((makale, i) => (
                                <HaberKarti key={i} makale={makale} />
                            ))}
                        </div>
                    </>
                )}
            </main>

            <footer>
                Ömer Yiğit Erdoğan Tarafından Yapıldı.
            </footer>
        </div>
    )
}
