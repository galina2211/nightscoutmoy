import json, os
D=os.path.dirname(os.path.abspath(__file__))
head=open(f"{D}/../shared/_head.html").read(); tail=open(f"{D}/../shared/_tail.html").read(); sc=open(f"{D}/../shared/chars.js").read()+"\n"+open(f"{D}/_scenes.js").read()
sc="const scenes=[];function S(a,b,fn){scenes.push({a,b,fn})}\n"+sc.replace(' fill="url(#gPaper)" opacity=".5"',' fill="none"')
tail=tail.replace("window.TOTAL=58.2;","window.TOTAL=58.6;")
open(f"{D}/scene.html","w").write(head+sc+tail)
# субтитры
starts=json.load(open(f"{D}/timing.json"))
chunks=[["Четыреста тринадцатой","записи НЕ БЫЛО."],
["Эта страница была","белее остальных.","Другая нитка.","Свежие чернила.","Её ПЕРЕПИСАЛИ."],
["Опять сидишь тут","ночами, Ветров?"],
["Слушай, а ты узнал,","кто подкинул тебе","ПАСПОРТ с ключами?","Ну, месяц назад."],
["Нашёлся — и ладно."],
["Тогда я не придал","этому значения."],
["Мам…","у меня был БРАТ?"],
["Что за глупости, Марик.","У меня был","только ТЫ."],
["Она трёт кольцо, да?","Она всегда трёт кольцо,","когда ВРЁТ."],
["Я её не видел.","Но знал:","сейчас она трёт КОЛЬЦО."],
["Утром я выбросил","синюю щётку.","Вечером она СНОВА","стояла в стакане."],
["Ты так спокойно","спишь, БРАТ."],
["Фото сделали","вчера ночью.","В 3:17.","От ИЗНОЖЬЯ","моей кровати."],
["Человек, которого не существует.","Серия вторая."]]
subs=[]
for (s,d,_,v),cs in zip(starts,chunks):
    tot=sum(len(c)+6 for c in cs);t=s
    for c in cs:
        e=t+d*(len(c)+6)/tot;subs.append({"s":round(t,3),"e":round(e,3),"text":c,"v":v});t=e
open(f"{D}/subs.js","w").write("const SUBS="+json.dumps(subs,ensure_ascii=False)+";")
def ts(x):
    ms=int(round(x*1000));return f"00:{ms//60000:02d}:{ms//1000%60:02d},{ms%1000:03d}"
open(f"{D}/../../02_seriya_2_subtitry.srt","w").write("\n".join(f"{i}\n{ts(x['s'])} --> {ts(x['e'])}\n{x['text']}\n" for i,x in enumerate(subs,1)))
print(len(subs))
