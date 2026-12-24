"""Generate a separate, modern Vietnamese character encoding. Run after build.py."""
import csv, json, unicodedata as ud
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from build import outline, rows

# One base per Vietnamese letter. Suffixes and all derived forms are project conventions.
alphabet='aăâbcdđeêghiklmnoôơpqrstuưvxy'
vowels='aăâeêioôơuưy'
base={
'a':('N02',''),'ă':('N02','M26 16Q48 38 74 16'),'â':('N02','M26 20L50 4L74 20'),
'b':('P17','M18 77H49'),'c':('P09',''),'d':('P03','M50 49V80'),'đ':('P03',''),
'e':('N06',''),'ê':('N06','M25 16L50 2L75 16'),'g':('P05','M65 66V78'),
'h':('P06',''),'i':('','M40 29Q64 16 48 73M57 5H59'),
'k':('P09','M16 26L30 39'),'l':('P16',''),'m':('P10',''),'n':('P15',''),
'o':('N01',''),'ô':('N01','M26 12L50 -3L74 12'),'ơ':('N01','M67 32Q90 29 85 10'),
'p':('P18',''),'q':('P09','M70 71L85 84'),'r':('P05',''),'s':('P01',''),
't':('P08',''),'u':('N08',''),'ư':('N03',''),'v':('P17',''),'x':('P02',''),
'y':('','M26 20L50 57L78 19M50 57Q42 80 25 81')}
tones=['','M42 13L57 21','M43 21L57 13','M43 14Q62 6 51 21',
       'M37 18Q43 11 50 17T64 15','M48 93H52']
names=['ngang','huyền','sắc','hỏi','ngã','nặng']
paths={r['id']:r['paths'][0] for r in rows}
table=[]
glyphs={'.notdef':outline('M25 18H75V82H25Z'),'space':outline('')}
cmap={32:'space'}
with open('Viet178.csv','w',encoding='utf-8-sig',newline='') as file:
    writer=csv.writer(file)
    writer.writerow(['Quốc ngữ','Mã riêng','Chữ nền','Thanh','Tham khảo hình','Dạng chữ'])
    for a in alphabet:
        ref,extra=base[a]
        for t,mark in enumerate(['','\u0300','\u0301','\u0309','\u0303','\u0323'] if a in vowels else ['']):
            for upper in [False,True]:
                letter=ud.normalize('NFC',(a.upper() if upper else a)+mark)
                assert len(letter)==1
                cp=0xe100+len(table)
                key=f'uni{cp:04X}'
                stem=paths.get(ref,'')+' '+extra
                signs=tones[t]+('M9 23V11H18' if upper else '')
                glyphs[key]=outline(stem.strip(),modern=True,signs=signs)
                cmap[cp]=key
                tone=names[t] if a in vowels else '—'
                table.append([letter,ref,extra,signs,tone])
                writer.writerow([letter,f'U+{cp:04X}',a,tone,ref or 'Sáng tạo', 'hoa' if upper else 'thường'])
assert len(set(r[0] for r in table))==len(table)==178
Path('viet-map.js').write_text('const vietMap = '+json.dumps(table,ensure_ascii=False)+';\n',encoding='utf8')
font=FontBuilder(1000,isTTF=True)
font.setupGlyphOrder(list(glyphs))
font.setupCharacterMap(cmap)
font.setupGlyf(glyphs)
font.setupHorizontalMetrics({k:(840 if k!='space' else 440,getattr(g,'xMin',0)) for k,g in glyphs.items()})
font.setupHorizontalHeader(ascent=920,descent=-220)
font.setupNameTable(dict(familyName='Dong Son Viet',styleName='Regular',psName='DongSonViet-Regular',fullName='Dong Son Viet Regular',version='Version 1.0'))
font.setupOS2(sTypoAscender=920,sTypoDescender=-220,usWinAscent=920,usWinDescent=220)
font.setupPost()
font.save('DongSonViet.ttf')
font.font.flavor='woff2'
font.save('DongSonViet.woff2')
