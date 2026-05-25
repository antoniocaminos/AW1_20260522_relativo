proyecto-relativas/
│
├── index.html
│
├── pages/
│   └── contacto.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── main.js
│
└── images/
    └── logo.png

git@github.com:antoniocaminos/AW1_20260522_relativo.git

🧪 Resultados esperados en Vercel
Archivo	                       URL en Vercel	                            ¿Funciona?
index.html	                   midominio.vercel.app/index.html	            ✅ Sí
index-absoluto.html	           midominio.vercel.app/index-absoluto.html	    ⚠️ Parcial (CSS/JS fallan)
pages/contacto.html	           midominio.vercel.app/pages/contacto.html	    ✅ Sí
CSS	Ruta relativa              ./css/styles.css	                            ✅ Sí
CSS	Ruta absoluta              /css/styles.css	                            ❌ No (404)

📊 Tabla comparativa para explicar a alumnos

Tipo de ruta	               Ejemplo	En local	En Vercel (subcarpeta)	            ¿Recomendada?
Relativa	                   ./css/style.css	    ✅	    ✅	                    ✅ SÍ
Relativa (subir)	           ../css/style.css	    ✅	    ✅	                    ✅ SÍ
Raíz	                       css/style.css	    ✅	    ✅	                    ✅ SÍ
Absoluta	                   /css/style.css	    ✅	    ❌ (si no está en raíz)	❌ NO