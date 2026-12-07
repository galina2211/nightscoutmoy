import json, os
D=os.path.dirname(os.path.abspath(__file__))
head=open(f"{D}/../shared/_head.html").read(); tail=open(f"{D}/../shared/_tail.html").read(); sc=open(f"{D}/../shared/chars.js").read()+"\n"+open(f"{D}/_scenes.js").read()
sc=sc
tail=tail.replace("window.TOTAL=58.2;","window.TOTAL=60.4;")
open(f"{D}/scene.html","w").write(head+sc+tail)
# субтитры
starts=json.load(open(f"{D}/timing.json"))
chunks=[["Соня не была","АРХИВИСТКОЙ."],
["Я журналистка.","Одиннадцать детей","в этом городе","ИСЧЕЗЛИ из документов.","С 2003-го по 2006-й."],
["Записи переписывал","архивариус.","ОЛЕГ ВЕТРОВ."],
["Мой ОТЕЦ."],
["Номер одиннадцать.","Ветров Лев Олегович.","Новое имя —","ИЛЬЯ САВИН."],
["На фото было","МОЁ лицо.","Только без шрама."],
["Последний адрес —","твой дом.","Квартира 48."],
["Прямо НАДО МНОЙ.","Дверь была","не заперта."],
["На стенах — я.","СОТНИ фотографий.","Как я сплю.","Как я ем.","Как я выхожу из дома."],
["Кофе — две ложки сахара.","Часы — на левой руке.","Шрам — подбородок, слева."],
["На мониторе","была моя кухня.","ПРЯМО СЕЙЧАС.","Кто-то в моём худи","гладил моего кота."],
["И помахал мне.","ЛЕВОЙ рукой."],
["Человек, которого не существует.","Серия третья."]]
subs=[]
for (s,d,_,v),cs in zip(starts,chunks):
    tot=sum(len(c)+6 for c in cs);t=s
    for c in cs:
        e=t+d*(len(c)+6)/tot;subs.append({"s":round(t,3),"e":round(e,3),"text":c,"v":v});t=e
open(f"{D}/subs.js","w").write("const SUBS="+json.dumps(subs,ensure_ascii=False)+";")
def ts(x):
    ms=int(round(x*1000));return f"00:{ms//60000:02d}:{ms//1000%60:02d},{ms%1000:03d}"
open(f"{D}/../../03_seriya_3_subtitry.srt","w").write("\n".join(f"{i}\n{ts(x['s'])} --> {ts(x['e'])}\n{x['text']}\n" for i,x in enumerate(subs,1)))
print(len(subs))
