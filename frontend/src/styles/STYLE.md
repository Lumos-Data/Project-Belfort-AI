            +--------------------------+            
            |     tailwind.config.js   |  <-- Configuration:  
            |--------------------------|      defines custom themes,  
            |  - content (purge paths) |      colors, spacing, etc.  
            |  - theme extensions      |            
            |  - plugins               |            
            +------------+-------------+            
                         |                             
                         |  (Used by Tailwind to  
                         |   generate utility classes)  
                         ▼                             
            +--------------------------+            
            |    postcss.config.js     |  <-- Instructs PostCSS   
            |--------------------------|      to process CSS with  
            |  - tailwindcss plugin    |      Tailwind directives  
            |  - autoprefixer plugin   |      and add vendor prefixes.  
            +------------+-------------+            
                         |                             
                         ▼                             
            +--------------------------+            
            |  src/styles/index.css    |  <-- Global CSS file  
            |--------------------------|      that imports Tailwind’s  
            |  @tailwind base;         |      base, components, and  
            |  @tailwind components;   |      utilities into your app.  
            |  @tailwind utilities;    |      (Optional extra custom CSS  
            |                          |       can be added here)  
            +------------+-------------+            
                         |                             
                         ▼                             
            +--------------------------+            
            |   main.js or App.js      |  <-- Imports "index.css"  
            |--------------------------|      to make styles available  
            | import "./styles/index.css";  |      globally across components  
            +--------------------------+            
