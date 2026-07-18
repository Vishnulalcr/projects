with open('script.js', 'r', encoding='utf-8') as f: text = f.read(); text = text.replace('\'mousedown\'', '\'pointerdown\''); f = open('script.js', 'w', encoding='utf-8'); f.write(text); f.close()
