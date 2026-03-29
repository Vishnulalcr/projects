with open('script.js', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace("'pointerdown'", "'mousedown'")

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(text)
