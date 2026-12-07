import json, os
D=os.path.dirname(os.path.abspath(__file__))
head=open(f"{D}/../shared/_head.html").read(); tail=open(f"{D}/../shared/_tail.html").read(); import re
h3=open(f"{D}/../ep3/_scenes.js").read()
helpers=h3[h3.index("function pressCard"):h3.index("// ") if False else h3.index("\nS(")]
sc=open(f"{D}/../shared/chars.js").read()+"\n"+helpers+"\n"+open(f"{D}/_scenes.js").read()
sc=sc
tail=tail.replace("window.TOTAL=58.2;","window.TOTAL=57.0;")
open(f"{D}/scene.html","w").write(head+sc+tail)
# субтитры
starts=json.load(open(f"{D}/timing.json"))
chunks=[["Кухня была пуста.","Кофе ещё тёплый.","БЕЗ САХАРА."],
["Дача. Полночь. Один."],
["Впервые я увидел","ЕГО лицо.","СВОЁ лицо."],
["Отец отдал одного из нас","за долг.","Знаешь, почему МЕНЯ?"],
["Ты сказал им,","что я тебя толкнул.","Но ТОЛКНУЛ ТЫ."],
["Мам… это правда?"],
["Ты сказал,","что Лёва тебя толкнул…","Нам было ПРОЩЕ поверить."],
["Она НЕ ТЁРЛА кольцо."],
["Дай мне ОДИН ДЕНЬ, брат.","Мамин день рождения.","Хоть раз прийти к ней","СЫНОМ."],
["Мы поменялись одеждой.","Он НАРИСОВАЛ себе","мой шрам."],
["Я смотрел, как брат","обнимает мою маму.","И впервые за месяц","уснул спокойно."],
["Я проснулся у себя.","Голова раскалывалась."],
["Спасибо за день, брат.","Больше я тебя","не побеспокою."],
["Человек, которого не существует.","Серия четвёртая."]]
subs=[]
for (s,d,_,v),cs in zip(starts,chunks):
    tot=sum(len(c)+6 for c in cs);t=s
    for c in cs:
        e=t+d*(len(c)+6)/tot;subs.append({"s":round(t,3),"e":round(e,3),"text":c,"v":v});t=e
open(f"{D}/subs.js","w").write("const SUBS="+json.dumps(subs,ensure_ascii=False)+";")
def ts(x):
    ms=int(round(x*1000));return f"00:{ms//60000:02d}:{ms//1000%60:02d},{ms%1000:03d}"
open(f"{D}/../../04_seriya_4_subtitry.srt","w").write("\n".join(f"{i}\n{ts(x['s'])} --> {ts(x['e'])}\n{x['text']}\n" for i,x in enumerate(subs,1)))
print(len(subs))
