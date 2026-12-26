"""İngilizce sayfaları (en/) Türkçe sayfalardan üretir.

Türkçe bir sayfayı değiştirdikten sonra depo klasöründe çalıştır:
    python _araclar/en-uret.py

İngilizcesi HTML'in içinde durur:
    data-en="..."        etiketin metni
    data-en-alt="..."    alt, content, href, aria-label gibi nitelikler (data-en-<nitelik>)
    data-dilli="tr-*"    dile göre değişen görsel (* yerine en gelir)
"""
import re
from pathlib import Path

DEPO = Path(__file__).resolve().parent.parent
SITE = "https://kavala-g.github.io/"
SAYFALAR = {"index.html": "", "candydoku.html": "candydoku", "petalomino.html": "petalomino"}


def nitelikler(m):
    """data-en-x="Y" değerini x niteliğine taşır, dile bağlı görseli seçer."""
    etiket = m[0]
    for ad, deger in re.findall(r' data-en-([\w-]+)="([^"]*)"', etiket):
        etiket = etiket.replace(f' data-en-{ad}="{deger}"', "")
        etiket, n = re.subn(rf'( {ad}=")[^"]*"', lambda k: k[1] + deger + '"', etiket)
        if n != 1:
            raise SystemExit(f"data-en-{ad} için {ad} niteliği bulunamadı: {etiket[:120]}")
    dilli = re.search(r' data-dilli="([^"]*)"', etiket)
    if dilli:
        etiket = etiket.replace(dilli[0], "")
        etiket = re.sub(r' src="[^"]*"', f' src="{dilli[1].replace("*", "en")}"', etiket)
    return etiket


def cevir(s, yol):
    baslik = re.search(r' data-baslik-en="([^"]*)"', s)
    s = s.replace(baslik[0], "").replace('<html lang="tr"', '<html lang="en"')
    s = re.sub(r"<title>[^<]*</title>", f"<title>{baslik[1]}</title>", s)
    s = re.sub(r'(property="og:title" content=")[^"]*', lambda m: m[1] + baslik[1], s)
    s = re.sub(r"<[a-zA-Z][^>]*>", nitelikler, s)
    s = re.sub(r'(<(\w+)\b[^>]*?) data-en="([^"]*)"([^>]*>)[^<]*(</\2>)', r"\1\4\3\5", s)
    for once, sonra in (
        (f'rel="canonical" href="{SITE}{yol}"', f'rel="canonical" href="{SITE}en/{yol}"'),
        (f'property="og:url" content="{SITE}{yol}"', f'property="og:url" content="{SITE}en/{yol}"'),
        (f'href="en/{yol}" hreflang="en" lang="en">English<', f'href="../{yol}" hreflang="tr" lang="tr">Türkçe<'),
    ):
        if s.count(once) != 1:
            raise SystemExit(f"{yol or 'index'}: beklenen satır bulunamadı: {once}")
        s = s.replace(once, sonra)
    s = s.replace("&amp;hl=tr", "&amp;hl=en")
    # Görseller, stil ve betik bir üst klasörde.
    s = re.sub(r'((?:src|href)=")(?=[\w-]+\.(?:webp|png|jpg|css|js)")', r"\1../", s)
    return re.sub(r"url\((?=[\w-]+\.\w+\))", "url(../", s)


def main():
    (DEPO / "en").mkdir(exist_ok=True)
    for dosya, yol in SAYFALAR.items():
        ham = (DEPO / dosya).read_bytes().decode("utf-8")
        satir_sonu = "\r\n" if "\r\n" in ham else "\n"
        ham = ham.replace("\r\n", "\n")
        # Sayfa içi betikler dokunulmadan geçer; onlar dili ortak.js'ten okur.
        parcalar = re.split(r"(<script>.*?</script>)", ham, flags=re.S)
        betikler = parcalar[1::2]
        govde = cevir("\0".join(parcalar[0::2]), yol)
        for b in betikler:
            govde = govde.replace("\0", b, 1)
        kalan = re.findall(r"data-en[\w-]*=|data-dilli", govde)
        if kalan:
            raise SystemExit(f"{dosya}: çevrilmeden kalan nitelik var: {kalan[:3]}")
        (DEPO / "en" / dosya).write_bytes(govde.replace("\n", satir_sonu).encode("utf-8"))
        print("en/" + dosya)


if __name__ == "__main__":
    main()
