from pathlib import Path
import datetime,re
year=datetime.datetime.now(datetime.timezone.utc).year
s=Path('template.md').read_text()
def view(light):
 side,color=('Light','blue') if light else ('Dark','red')
 a=f'<details name="force"{" open" if not light else ""}><summary>{"🔵" if light else "🔴"} <strong>{side} side</strong></summary>\n\n'
 a+=s[s.index('<picture>'):s.index('<a href="https://erikhartouni.github.io/ErikHartouni/">')].replace('FFD95A','2786DE' if light else 'FFD95A')
 for y in range(year,2022,-1):
  a+=f'<details name="{color}-year"{" open" if y==year else ""}><summary><strong>{y}</strong></summary>\n\n'
  for still in [False,True]:
   file=color+('' if y==year else str(y))+('-still' if still else '')+'.svg'
   label='⏸ Pause · Still view' if still else '▶ Play · Animated view'
   a+=f'<details name="{color}-{y}"{" open" if not still else ""}><summary>{label}</summary>\n\n<img width="100%" src="./docs/{file}" alt="{y} contribution calendar">\n\n</details>\n\n'
  a+='</details>\n\n'
 a+=s[s.index('<h2 align="center">Popular'):]+'\n</details>\n'
 return re.sub(r'<picture><source [^>]*srcset="([^"]+)"><img width="100%" src="([^"]+)" alt="([^"]*)"></picture>',lambda m:f'<img width="100%" src="{m[1 if light else 2]}" alt="{m[3]}">',a)
Path('README.md').write_text(view(True)+'\n'+view(False))
