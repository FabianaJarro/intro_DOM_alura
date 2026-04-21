notas= [2,5,4,5,6,70,4]

def analisar_notas(lista_notas):
    for nota in lista_notas:

        if nota >= 0:
            if nota <= 10:

                if nota >= 9:
                    print("Excelente")

                elif nota >= 7:
                    print("Aprovado")

                elif nota >= 5:
                    print("Recuperação")

                elif nota >= 3:
                    print("Quase reprovado")

                else:
                    print("Reprovado")

            else:
                print("Nota inválida (maior que 10)")

        else:
            print("Nota inválida (negativa)")


print(analisar_notas(notas))