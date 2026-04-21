def f(x):
    for a in x:
     if a>=0:
      if a<=10:
       if a>=9:
        print("Excelente")
       elif a>=7:
        print("Aprovado")
       elif a>=5:
        print("Recuperacao")
       elif a>=3:
        print("Quase reprovado")
       else:
        print("Reprovado")
      else:
       print("Erro")
     else:
      print("Erro")


d=[-2,5,40,9,3,10,2]
f(d)

# Erro
# Recuperacao
# Erro
# Excelente
# Quase reprovado
# Excelente
# Reprovado