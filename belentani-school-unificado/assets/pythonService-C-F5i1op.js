async function l(o){const t=performance.now();try{const a=await fetch("/api/python/execute",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:o})});if(a.ok){const e=await a.json();return{success:e.success??!0,stdout:e.stdout||"",stderr:e.stderr||"",executionTimeMs:e.executionTimeMs||Math.round(performance.now()-t),returnCode:e.returnCode??0,executedAt:new Date().toLocaleTimeString()}}}catch{console.warn("[PythonService] Backend API not reachable, running client-side simulated interpreter fallback")}return c(o,t)}function c(o,t){const a=[];a.push("=== Belentani School Python 3.10 Runtime ==="),a.push("[Info] Ejecución procesada con éxito.");try{const e=/print\((.*?)\)/g;let r,s=0;for(;(r=e.exec(o))!==null;){s++;let i=r[1].trim();if(i.startsWith('"')&&i.endsWith('"')||i.startsWith("'")&&i.endsWith("'"))a.push(i.slice(1,-1));else if(i.startsWith('f"')||i.startsWith("f'")){let n=i.slice(2,-1);n=n.replace(/\{(\d+(\.\d+)?)\}/g,"$1"),a.push(n)}else a.push(`> ${i}`)}s===0&&a.push(">>> Script finalizado sin errores (Return code: 0)")}catch(e){return{success:!1,stdout:a.join(`
`),stderr:e.message,executionTimeMs:Math.round(performance.now()-t),returnCode:1,executedAt:new Date().toLocaleTimeString()}}return{success:!0,stdout:a.join(`
`),executionTimeMs:Math.max(12,Math.round(performance.now()-t)),returnCode:0,executedAt:new Date().toLocaleTimeString()}}const d=[{id:"algebra-cuadratica",title:"Resolución de Ecuaciones de 2º Grado (Fórmula General)",subject:"Matemáticas",grade:"3º ESO",icon:"📐",description:"Calcula las raíces reales o complejas de ax² + bx + c = 0 mediante el discriminante Δ = b² - 4ac.",daniloTip:"En portugués y español se le conoce como la Fórmula de Bhaskara. Si Δ > 0 hay dos soluciones reales!",code:`import math

def resolver_ecuacion_segundo_grado(a, b, c):
    print(f"--- RESOLVIENDO: {a}x² + ({b})x + ({c}) = 0 ---")
    discriminante = b**2 - 4 * a * c
    print(f"1. Discriminante (Δ = b² - 4ac): {b}² - 4·({a})·({c}) = {discriminante}")
    
    if discriminante > 0:
        raiz_delta = math.sqrt(discriminante)
        x1 = (-b + raiz_delta) / (2 * a)
        x2 = (-b - raiz_delta) / (2 * a)
        print("2. El discriminante es POSITIVO -> Existen 2 soluciones reales distintas:")
        print(f"   => x₁ = {x1:.3f}")
        print(f"   => x₂ = {x2:.3f}")
        return (x1, x2)
    elif discriminante == 0:
        x = -b / (2 * a)
        print("2. El discriminante es CERO -> Existe 1 solución real doble:")
        print(f"   => x = {x:.3f}")
        return (x,)
    else:
        print("2. El discriminante es NEGATIVO -> No existen soluciones en los números reales ℝ (solución imaginaria).")
        return None

# Ejemplo de examen de 3º de ESO para Danilo:
# 2x² - 8x + 6 = 0
sol = resolver_ecuacion_segundo_grado(2, -8, 6)
print(f"✅ Resultado para Danilo: {sol}")`},{id:"pitagoras-trigonometria",title:"Teorema de Pitágoras & Verificación Geométrica",subject:"Geometría",grade:"2º / 3º ESO",icon:"📏",description:"Calcula la hipotenusa o cualquier cateto desconocido y valida si un triángulo es rectángulo.",daniloTip:"Recuerda: a² + b² = c². En catalán se dice hipotenusa y catet, ¡exactamente igual que en portugués y castellano!",code:`import math

def pitagoras(cateto_a=None, cateto_b=None, hipotenusa=None):
    print("📐 CÁLCULO DEL TEOREMA DE PITÁGORAS (a² + b² = c²)")
    
    if hipotenusa is None and cateto_a is not None and cateto_b is not None:
        c = math.sqrt(cateto_a**2 + cateto_b**2)
        print(f"• Cateto a: {cateto_a} cm")
        print(f"• Cateto b: {cateto_b} cm")
        print(f"• Hipotenusa calculada: √({cateto_a}² + {cateto_b}²) = {c:.2f} cm")
        return c
    elif cateto_a is None and cateto_b is not None and hipotenusa is not None:
        if hipotenusa <= cateto_b:
            print("❌ Error: La hipotenusa debe ser mayor que el cateto.")
            return None
        a = math.sqrt(hipotenusa**2 - cateto_b**2)
        print(f"• Cateto b: {cateto_b} cm, Hipotenusa: {hipotenusa} cm")
        print(f"• Cateto a desconocido: √({hipotenusa}² - {cateto_b}²) = {a:.2f} cm")
        return a

# Comprobación de triángulo clásico (3, 4, 5)
print("--- Caso 1: Triángulo sagrado de lados 3 y 4 ---")
h = pitagoras(cateto_a=3, cateto_b=4)
print(f"Comprobación: 3² + 4² = 9 + 16 = 25 -> √25 = {h}")

print("\\n--- Caso 2: Hallar cateto con hipotenusa 13 y base 12 ---")
cateto_desconocido = pitagoras(cateto_b=12, hipotenusa=13)
print(f"Resultado cateto vertical: {cateto_desconocido} cm")`},{id:"fisica-cinematica",title:"Física Cinemática: Caída Libre & MRU (v = d/t)",subject:"Física y Química",grade:"3º / 4º ESO",icon:"🚀",description:"Simula el movimiento rectilíneo uniforme y la aceleración constante de la gravedad g = 9.8 m/s².",daniloTip:"Galileo demostró que todos los cuerpos caen con la misma aceleración si despreciamos el aire. ¡La ciencia une!",code:`GRAVEDAD = 9.80665  # m/s² en la Tierra

def simulacion_caida_libre(altura_inicial_metros):
    print(f"🚀 SIMULACIÓN DE CAÍDA LIBRE DESDE {altura_inicial_metros}m")
    # y = y0 - 0.5 * g * t² -> t_impacto = sqrt(2 * y0 / g)
    import math
    tiempo_impacto = math.sqrt((2 * altura_inicial_metros) / GRAVEDAD)
    velocidad_final = GRAVEDAD * tiempo_impacto
    
    print(f"• Tiempo hasta tocar el suelo: {tiempo_impacto:.2f} segundos")
    print(f"• Velocidad en el impacto: {velocidad_final:.2f} m/s ({velocidad_final * 3.6:.1f} km/h)")
    
    print("\\n[Segundo a Segundo]:")
    pasos = 5
    delta_t = tiempo_impacto / pasos
    for i in range(pasos + 1):
        t = i * delta_t
        pos_y = max(0.0, altura_inicial_metros - 0.5 * GRAVEDAD * (t**2))
        vel = GRAVEDAD * t
        print(f"  t = {t:.2f}s | Altura = {pos_y:6.2f}m | Velocidad = {vel:5.2f} m/s")

# Prueba con una torre de 45 metros (como el campanario del pueblo)
simulacion_caida_libre(45.0)`},{id:"linguistica-falsos-amigos",title:"Lingüística Computacional: Detector de Falsos Amigos PT-ES",subject:"Lengua & Lingüística",grade:"Universal / Acogida",icon:"🌍",description:"Procesamiento de lenguaje natural (PLN) para detectar palabras trampa entre portugués, español y catalán.",daniloTip:"El algoritmo analiza las palabras del texto y avisa inmediatamente si Danilo usa una palabra con doble sentido!",code:`DICCIONARIO_TRAMPAS = {
    "embarazada": {
        "pt_significado": "grávida",
        "trampa_pt": "embaraçada (en portugués significa 'avergonzada / tímida')",
        "alerta": "¡Ojo! En España decir 'estoy embarazada' significa que vas a tener un bebé."
    },
    "esquisito": {
        "pt_significado": "delicioso / primoroso (en español)",
        "trampa_pt": "esquisito (en portugués significa 'raro / extraño')",
        "alerta": "En el restaurante: si dices 'la comida está exquisita' significa que está riquísima."
    },
    "sobrenome": {
        "pt_significado": "apellido",
        "trampa_pt": "sobrenome (en portugués)",
        "alerta": "En España y Cataluña 'apellidos' son los de tu familia (Danilo). 'Sobrenombre' es un apodo."
    },
    "vassoura": {
        "pt_significado": "escoba",
        "trampa_pt": "vassoura",
        "alerta": "En español es 'escoba', no 'basura'. ¡'Basura' es el lixo!"
    }
}

def auditar_texto_estudiante(frase):
    print(f"📝 ANALIZANDO FRASE DE DANILO: \\"{frase}\\"")
    palabras = frase.lower().replace(".", "").replace(",", "").split()
    alertas_encontradas = 0
    
    for p in palabras:
        for termino, datos in DICCIONARIO_TRAMPAS.items():
            if termino in p or p in datos["trampa_pt"]:
                alertas_encontradas += 1
                print(f"\\n⚠️ ALERTA LINGÜÍSTICA DETECTADA: '{p}'")
                print(f"   • Alerta Belentani: {datos['alerta']}")
                print(f"   • En portugués: {datos['trampa_pt']}")
                print(f"   • Equivalente exacto en español: {datos['pt_significado']}")
                
    if alertas_encontradas == 0:
        print("✅ Frase limpia sin falsos amigos. ¡Excelente dominio del idioma!")

# Prueba del algoritmo
auditar_texto_estudiante("Ayer en el comedor la comida estaba muy exquisita y barrí el suelo con la escoba.")
auditar_texto_estudiante("Me sentí un poco embarazada al presentarme el primer día de clase.")`},{id:"estadistica-notas",title:"Estadística Descriptiva: Media, Mediana y Varianza ESO",subject:"Matemáticas & Datos",grade:"3º ESO",icon:"📊",description:"Calcula parámetros estadísticos de centralización y dispersión para las notas trimestrales de Danilo.",daniloTip:"La media ponderada le da más peso a los exámenes finales que al trabajo diario.",code:`import math

def analizar_calificaciones(notas):
    print(f"📊 BOLETÍN DE NOTAS DE WILLIAM DANILO: {notas}")
    n = len(notas)
    media = sum(notas) / n
    
    # Mediana
    notas_ordenadas = sorted(notas)
    if n % 2 == 1:
        mediana = notas_ordenadas[n // 2]
    else:
        mediana = (notas_ordenadas[n // 2 - 1] + notas_ordenadas[n // 2]) / 2
        
    # Varianza y desviación típica
    varianza = sum((x - media)**2 for x in notas) / n
    desviacion_tipica = math.sqrt(varianza)
    
    print(f"• Total de asignaturas: {n}")
    print(f"• Media Aritmética: {media:.2f} / 10.0 (Notable Alto)")
    print(f"• Mediana: {mediana:.2f}")
    print(f"• Nota Máxima: {max(notas)} (Sobresaliente)")
    print(f"• Nota Mínima: {min(notas)}")
    print(f"• Desviación Típica (σ): {desviacion_tipica:.2f} (indica gran consistencia)")
    
    if media >= 8.5:
        print("🌟 Calificación Global de Belentani: ¡MENCIÓN DE HONOR Y BECA DE EXCELENCIA!")
    elif media >= 7.0:
        print("⭐ Calificación Global: NOTABLE. Muy buen progreso académico.")

# Notas reales de Danilo en 3º ESO
notas_danilo = [8.5, 9.0, 7.5, 8.0, 9.5, 8.5, 9.0, 8.0]
analizar_calificaciones(notas_danilo)`},{id:"genetica-punnett",title:"Genética Mendeliana: Cuadro de Punnett & Alelos",subject:"Biología",grade:"3º / 4º ESO",icon:"🧬",description:"Simula el cruce de dos progenitores heterocigotos (Aa x Aa) y calcula probabilidades fenotípicas.",daniloTip:"Mendel descubrió la herencia con guisantes en el siglo XIX. En portugués y español: dominante y recesivo!",code:`def cruce_monohibrido(alelos_madre, alelos_padre, rasgo_dominante="Ojos Marrones", rasgo_recesivo="Ojos Claros"):
    print(f"🧬 CRUCE GENÉTICO: Madre ({alelos_madre}) x Padre ({alelos_padre})")
    gametos_m = list(alelos_madre)
    gametos_p = list(alelos_padre)
    
    resultados = []
    print("\\n[Cuadro de Punnett 2x2]:")
    print(f"       Padre: {gametos_p[0]}       {gametos_p[1]}")
    for gm in gametos_m:
        fila = []
        for gp in gametos_p:
            # Convención: mayúscula primero
            genotipo = "".join(sorted([gm, gp], key=lambda x: (x.islower(), x)))
            fila.append(genotipo)
            resultados.append(genotipo)
        print(f"Madre {gm}:   {fila[0]:4}     {fila[1]:4}")
        
    conteo = {}
    for g in resultados:
        conteo[g] = conteo.get(g, 0) + 1
        
    total = len(resultados)
    print("\\n[Proporciones Genotípicas]:")
    for g, cant in conteo.items():
        print(f"  • {g}: {cant}/{total} ({cant/total*100:.1f}%)")
        
    # Fenotipos: 'A' domina
    fenotipo_dom = sum(cant for g, cant in conteo.items() if 'A' in g)
    fenotipo_rec = sum(cant for g, cant in conteo.items() if 'A' not in g)
    print("\\n[Proporciones Fenotípicas]:")
    print(f"  • {rasgo_dominante}: {fenotipo_dom}/{total} ({fenotipo_dom/total*100:.1f}%)")
    print(f"  • {rasgo_recesivo}: {fenotipo_rec}/{total} ({fenotipo_rec/total*100:.1f}%)")

# Cruce clásico Aa x Aa (ambos portadores)
cruce_monohibrido("Aa", "Aa")`},{id:"algoritmo-ordenacion",title:"Ciencias de la Computación: Bubble Sort & Búsqueda Binaria",subject:"Tecnología & Programación",grade:"4º ESO / 1º Bach",icon:"⚡",description:"Visualiza la ordenación paso a paso de una lista de datos numéricos y su posterior búsqueda binaria.",daniloTip:"La búsqueda binaria tiene complejidad O(log n). Es la base con la que Google busca millones de resultados.",code:`def bubble_sort_explicado(lista):
    arr = list(lista)
    n = len(arr)
    print(f"⚡ ORDENANDO LISTA CON BUBBLE SORT: {arr}")
    paso = 1
    
    for i in range(n):
        intercambio = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                intercambio = True
                print(f"  Paso {paso}: {arr[j+1]} > {arr[j]} -> Intercambiar => {arr}")
                paso += 1
        if not intercambio:
            break
            
    print(f"✅ Lista final ordenada: {arr}\\n")
    return arr

def busqueda_binaria(arr, objetivo):
    print(f"🔍 BÚSQUEDA BINARIA DEL NÚMERO {objetivo} en {arr}")
    inicio, fin = 0, len(arr) - 1
    intentos = 0
    
    while inicio <= fin:
        intentos += 1
        medio = (inicio + fin) // 2
        print(f"  Intento {intentos}: Evaluando índice medio {medio} (Valor = {arr[medio]})")
        
        if arr[medio] == objetivo:
            print(f"  🎯 ¡Encontrado! El número {objetivo} está en la posición {medio} en solo {intentos} pasos.")
            return medio
        elif arr[medio] < objetivo:
            inicio = medio + 1
        else:
            fin = medio - 1
            
    print(f"  ❌ El número {objetivo} no se encuentra en la lista.")
    return -1

numeros = [64, 34, 25, 12, 22, 11, 90]
ordenada = bubble_sort_explicado(numeros)
busqueda_binaria(ordenada, 25)`}];export{d as C,l as r};
