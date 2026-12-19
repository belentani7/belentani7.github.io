"""Genera patrones rítmicos para comparar con Pulso.java."""
def patron(pasos, golpes, giro):
    return [int((i + giro) * golpes % pasos < golpes) for i in range(pasos)]

if __name__ == "__main__":
    for n in (8, 12, 16):
        for k in range(1, n + 1):
            for g in range(n):
                pista = patron(n, k, g)
                assert sum(pista) == k
                print("".join(map(str, pista)))
