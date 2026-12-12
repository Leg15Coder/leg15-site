"""Генератор Open Graph изображений (1200x630) для RU и EN версий сайта."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "public"
WIDTH, HEIGHT = 1200, 630


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont:
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


FONT_BOLD = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]
FONT_REG = [
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
FONT_MONO = [
    r"C:\Windows\Fonts\consolab.ttf",
    r"C:\Windows\Fonts\consola.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
]


def draw_glow(base: Image.Image, center: tuple[int, int], radius: int, color: tuple[int, int, int, int]) -> None:
    layer = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    cx, cy = center
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=color)
    layer = layer.filter(ImageFilter.GaussianBlur(radius=radius // 2))
    base.alpha_composite(layer)


def generate_card(
    filename: str,
    badge: str,
    name: str,
    role: str,
    tagline: str,
    chips: list[str],
) -> None:
    img = Image.new("RGBA", (WIDTH, HEIGHT), (3, 5, 8, 255))

    # Мягкие космические пятна в палитре сайта
    draw_glow(img, (210, 140), 280, (168, 85, 247, 95))
    draw_glow(img, (980, 470), 310, (34, 211, 238, 80))
    draw_glow(img, (680, 120), 220, (244, 63, 94, 55))

    # Стеклянная внутренняя рамка
    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rounded_rectangle(
        (56, 56, WIDTH - 56, HEIGHT - 56),
        radius=32,
        fill=(10, 14, 26, 175),
        outline=(168, 85, 247, 95),
        width=2,
    )
    img.alpha_composite(overlay)

    draw = ImageDraw.Draw(img)
    f_badge = load_font(FONT_MONO, 22)
    f_name = load_font(FONT_BOLD, 66)
    f_role = load_font(FONT_BOLD, 34)
    f_tag = load_font(FONT_REG, 26)
    f_chip = load_font(FONT_MONO, 20)
    f_url = load_font(FONT_MONO, 24)

    # Верхний бейдж статуса
    draw.rounded_rectangle((104, 108, 430, 152), radius=14, fill=(168, 85, 247, 45), outline=(192, 132, 252, 130), width=1)
    draw.text((124, 118), badge, font=f_badge, fill=(216, 180, 254, 255))

    # Имя и роль
    draw.text((104, 186), name, font=f_name, fill=(255, 255, 255, 255))
    draw.text((104, 276), role, font=f_role, fill=(56, 189, 248, 255))
    draw.text((104, 336), tagline, font=f_tag, fill=(203, 213, 225, 255))

    # Нижние теги
    x = 104
    y = 432
    for chip in chips:
        bbox = draw.textbbox((0, 0), chip, font=f_chip)
        w = (bbox[2] - bbox[0]) + 36
        draw.rounded_rectangle((x, y, x + w, y + 44), radius=22, fill=(15, 23, 42, 210), outline=(56, 189, 248, 105), width=1)
        draw.text((x + 18, y + 11), chip, font=f_chip, fill=(226, 232, 240, 255))
        x += w + 16

    # Подпись домена
    draw.text((104, 515), "www.leg15.com", font=f_url, fill=(148, 163, 184, 255))

    # Монограмма справа
    draw.rounded_rectangle((955, 112, 1096, 253), radius=28, fill=(15, 23, 42, 220), outline=(56, 189, 248, 150), width=3)
    f_mono = load_font(FONT_MONO, 56)
    draw.text((986, 152), "ДР", font=f_mono, fill=(233, 213, 255, 255))

    out_path = PUBLIC_DIR / filename
    img.convert("RGB").save(out_path, format="PNG", optimize=True)
    print(f"Generated {out_path} ({out_path.stat().st_size} bytes)")


def main() -> None:
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    generate_card(
        filename="og-ru.png",
        badge="MIPT HSPE · ML ENGINEER",
        name="Дмитрий Ряжских",
        role="Студент ВШПИ МФТИ · ML Engineer",
        tagline="LLM, RAG, мультиагентные системы, алгоритмы и математика",
        chips=["МФТИ ВШПИ", "ex-Сбер (УИИ)", "RAG & LLM", "13 конспектов PDF"],
    )
    generate_card(
        filename="og-en.png",
        badge="MIPT HSPE · ML ENGINEER",
        name="Dmitry Ryazhskikh",
        role="MIPT HSPE Student · ML Engineer",
        tagline="LLMs, RAG, multi-agent systems, algorithms, and mathematics",
        chips=["MIPT HSPE", "ex-Sber R&I", "RAG & LLM", "13 Course Notes PDF"],
    )


if __name__ == "__main__":
    main()
