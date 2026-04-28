def classificar_notas(lista_notas):
    for nota in lista_notas:

        #validação da nota
        if nota < 0 or nota > 10:
            print("Nota inválida")
            continue

        #classificação usando matchcase
        match nota:
            case n if n >= 9:
                print("Excelente")

            case n if n >= 7:
                print("Aprovado")

            case n if n >= 5:
                print("Recuperação")

            case n if n >= 3:
                print("Quase reprovado")

            case _:
                print("Reprovado")
                
notas= [-2,5,40,9,3,10,2]
classificar_notas(notas)

# Nota inválida
# Recuperação
# Nota inválida
# Excelente
# Quase reprovado
# Excelente
# Reprovado


