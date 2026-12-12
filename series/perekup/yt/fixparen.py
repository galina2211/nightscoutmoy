import sys
for f in sys.argv[1:]:
    out=[]
    for l in open(f).read().split('\n'):
        if l.startswith('[T.') and '=>({' in l and l.rstrip().endswith('}],'): l=l.rstrip()[:-3]+'})],'
        out.append(l)
    open(f,'w').write('\n'.join(out))
