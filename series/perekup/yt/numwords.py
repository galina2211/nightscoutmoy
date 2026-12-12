import re
ONES="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def w(n):
    if n<20:return ONES[n]
    if n<100:return TENS[n//10]+("-"+ONES[n%10] if n%10 else "")
    if n<1000:return ONES[n//100]+" hundred"+(" "+w(n%100) if n%100 else "")
    if n<1000000:return w(n//1000)+" thousand"+(" "+w(n%1000) if n%1000 else "")
    return str(n)
def money(n):
    if 1100<=n<10000 and n%100==0 and n%1000!=0:return w(n//100)+" hundred"
    return w(n)
def spoken(t):
    t=re.sub(r'\$([\d,]+)',lambda m:money(int(m.group(1).replace(',','')))+" dollars",t)
    t=re.sub(r'\b(\d{1,3}(?:,\d{3})+)\b',lambda m:w(int(m.group(1).replace(',',''))),t)
    t=t.replace("F-150","F one-fifty").replace("R-T","R T")
    return t
if __name__=="__main__":
    for s in ["$2,300 leaving","$1,050 and $45","$7,550","54,000 miles","$20","$1,350 profit","$2,000"]:print(spoken(s))
