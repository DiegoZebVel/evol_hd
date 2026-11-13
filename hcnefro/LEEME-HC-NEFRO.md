# HC Nefro v2.2: historias clínicas de Nefrología

## Actualizar (si ya la tienes instalada)
1. **Antes de nada:** en la app → Ajustes → **Exportar respaldo**.
2. Descomprime el zip → carpeta `hcnefro`.
3. En tu repo de GitHub: entra a la carpeta `hcnefro` → **Add file → Upload files** → arrastra **todos los archivos** de la carpeta (reemplazan a los anteriores) → Commit.
4. Espera 5–10 minutos (lo que tarda GitHub en publicar). En el iPad abre la app con internet, ciérrala del todo y vuelve a abrirla; si aún dice la versión anterior, repítelo una vez más. Desde la v2.2 las siguientes actualizaciones entran a la primera. En Ajustes debe decir **HC Nefro v2.2**.
5. Tus datos se conservan y se pasan solos al formato nuevo (el perfil inmunológico se une al laboratorio).

## Instalar por primera vez
1. Sube la carpeta `hcnefro` completa al repo (Add file → Upload files → Commit).
2. En el iPad (Safari): `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/hcnefro/` → Compartir → Agregar a pantalla de inicio.
3. Ábrela una vez con internet. Ajustes → “Elaborado por”.

## Qué cambió en la v2.2
- **Paciente trasplantado:** al crear la HC, tercera opción **🔁 Trasplantado**. Pestaña **Trasplante**: fecha del trasplante, donante, detalle y **regímenes de inmunosupresión** (una fila por protocolo: fase, fármacos y dosis, desde, hasta, motivo de cambio).
  - En el Word: tabla de labs con la columna vertical **TX RENAL · fecha** que separa pre y post (por defecto creatinina, proteinuria 24 h y nivel de tacrolimus) y la tabla **Regímenes de inmunosupresión**. El trasplante sale también en Antecedentes y en la nota de ingreso.
  - El lector del ESSI reconoce el **nivel de tacrolimus**.
- **Todos los pulsos en la tabla:** las columnas de pulsos ya no se recortan con la fecha “Desde”.
- **Partir de una HC antigua:** ahora lee la tabla de labs vertical (la que hace la app desde la v2.0) con sus pulsos, la columna del trasplante, los valores en negrita, el tamizaje y la tabla de inmunosupresión. Ya no confunde los títulos de las tablas con informes.
- **Actualizaciones:** la app carga siempre la versión más nueva cuando hay internet (sin internet sigue funcionando con la copia guardada).

## Qué cambió en la v2.1
- **Cambiar DNI:** en Filiación (junto al DNI) o en Pacientes, botón **Cambiar DNI**. Se mueven también sus HC, labs y pulsos. Si el DNI nuevo ya es de otro paciente, no lo cambia y te avisa.

## Qué cambió en la v2.0
### Laboratorio en 3 pasos
1. **Subir:** 📄 PDF del ESSI (varios a la vez). Se guardan solos con la **fecha de resultado**, y los valores fuera de rango quedan marcados (salen en **negrita** en el Word). Si hay PDF de otro paciente (DNI distinto), no se importa. Fotos o texto pegado siguen con revisión antes de guardar.
2. **Elegir:** botón **💉 Pulso** (creatinina, proteinuria 24 h, albúmina + columnas de pulsos) o **🩺 Estudio** (todo, con imágenes). Luego ajusta a mano: fecha “Desde”, quita/pone fechas, elige exámenes por grupo (hemograma, función renal, orina 24 h, orina, hepático, lípidos, inmunología, serologías, AGA, marcadores…) y qué imágenes/informes salen, con un **resumen editable** para cada uno.
3. **Tabla:** vista previa igual al Word. Abajo, “Editar valores guardados” para corregir cualquier valor.

En el Word la tabla es como la del modelo: parámetros en filas, fechas en columnas (dd-mm / aa) y cada **pulso como columna amarilla vertical** (“7° MTP · 11-12-25”). Orina e inmunología/serologías van en tablas aparte. Si hay muchas fechas, la tabla se parte en dos.

### Pulsos
Agrégalos en cualquier orden y escribe tú el **N° de pulso**; la app solo los ordena por fecha. Al crear la HC de un pulso nuevo, propone el número siguiente.

### Antecedentes → Hospitalizaciones previas
Acápite propio (una por línea). Sale en la HC y en la nota de ingreso. También se lee al importar una HC antigua.

### Nota de ingreso (pestaña nueva)
Se arma con la HC: filiación, antecedentes (médicos, quirúrgicos, hospitalizaciones, alergias, medicación), historia, examen físico, exámenes auxiliares agrupados (HEMOGRAMA + PCR, AZOADOS Y ELECTROLITOS, AGA, PROTEINURIAS, SEDIMENTO URINARIO, PERFIL HEPÁTICO, INMUNOLOGÍA, OTROS, IMÁGENES; más reciente primero) y los diagnósticos como problemas. Tú completas estado basal, plan e indicaciones → **Copiar** o **TXT** para el ESSI. Usa lo que elegiste en Laboratorio.

### Otros
- La pestaña “Inmuno y tamizaje” ahora es **Tamizaje** (se llena sola con las serologías del ESSI).
- En Biopsia e informes puedes marcar si un informe “Es imagen” y escribir su resumen.

## Respaldo
Ajustes → Exportar respaldo (cada semana). Los datos viven solo en el iPad. Nunca borres los datos de Safari sin exportar antes un respaldo.
