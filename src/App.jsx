import { useState, useEffect } from "react";

const TESTS_DATA = [
  {
    id: "test1",
    title: "Test 1",
    subtitle: "Introducción, Hardware y Plan de instalación",
    color: "#3B82F6",
    icon: "🖥️",
    questions: [
      {"id":1,"topic":"so","q":"¿Cuál es la función principal de un sistema operativo?","opts":["Ejecutar juegos y aplicaciones de entretenimiento","Actuar como intermediario entre el hardware y el usuario, gestionando recursos","Conectarse a internet y gestionar el correo electrónico","Diseñar interfaces gráficas para programas"],"a":1,"exp":"El SO es el software fundamental que actúa como intermediario entre el hardware y el usuario. Su función principal es gestionar los recursos del hardware y proporcionar servicios a los programas y usuarios."},
      {"id":2,"topic":"so","q":"¿Cuántas funciones principales tiene encomendadas el sistema operativo según los apuntes?","opts":["5 funciones","7 funciones","9 funciones","12 funciones"],"a":2,"exp":"Según los apuntes, el SO tiene 9 funciones: administrar el procesador, administrar la memoria, comunicar dispositivos con usuarios, organizar datos, gestionar comunicaciones en red, facilitar E/S, ofrecer recuperación de errores, evitar interferencias entre usuarios y generar estadísticas."},
      {"id":3,"topic":"so","q":"¿Cuál de estas NO es una función del sistema operativo?","opts":["Gestión de procesos","Gestión de memoria","Diseño de páginas web","Gestión de dispositivos"],"a":2,"exp":"El diseño de páginas web es tarea de aplicaciones específicas, no del SO. Las funciones del SO incluyen gestión de procesos, memoria, dispositivos, archivos, red, seguridad y recuperación de errores."},
      {"id":4,"topic":"so","q":"¿Qué función del SO se encarga de controlar la creación, pausa y finalización de programas en ejecución?","opts":["Gestión de archivos","Gestión de procesos","Gestión de dispositivos","Gestión de red"],"a":1,"exp":"La gestión de procesos controla la ejecución de programas: creación, finalización, pausa y reanudación. También gestiona la asignación de CPU y permite que varios procesos se ejecuten simultáneamente."},
      {"id":5,"topic":"so","q":"¿Qué función del SO se ocupa de organizar y administrar archivos y directorios?","opts":["Gestión de memoria","Gestión de dispositivos","Gestión de archivos","Gestión de red"],"a":2,"exp":"La gestión de archivos organiza y administra archivos y directorios en los dispositivos de almacenamiento. Incluye la creación, eliminación, copia, movimiento y acceso a archivos."},
      {"id":6,"topic":"so","q":"¿Qué función del SO garantiza que las aplicaciones no se interfieran entre sí en el uso de la RAM?","opts":["Gestión de procesos","Gestión de memoria","Gestión de dispositivos","Gestión de red"],"a":1,"exp":"La gestión de memoria controla la asignación y liberación de la RAM. Garantiza que las aplicaciones no se interfieran entre sí y que utilicen la memoria de forma eficiente."},
      {"id":7,"topic":"so","q":"¿Qué tipos de sistemas operativos existen según su uso principal?","opts":["Solo de escritorio y móviles","Escritorio, móviles, servidores y empotrados/IoT","Solo propietarios y libres","Solo monousuario y multiusuario"],"a":1,"exp":"Los SO se clasifican según su uso en: escritorio (Windows, macOS, Linux), móviles (Android, iOS), servidores (Linux Server, Windows Server) y empotrados/IoT (RTOS, sistemas embebidos)."},
      {"id":8,"topic":"so","q":"¿Cuál de estos es un sistema operativo para servidores?","opts":["Android","iOS","Windows Server","macOS"],"a":2,"exp":"Windows Server (y también Linux Server) son sistemas operativos diseñados específicamente para entornos de servidor. Gestionan múltiples usuarios, recursos de red y servicios empresariales."},
      {"id":9,"topic":"so","q":"¿En qué tipo de sistema operativo se encuadran los RTOS?","opts":["Escritorio","Móvil","Servidor","Empotrado/IoT"],"a":3,"exp":"Los RTOS (Real Time Operating Systems) son sistemas operativos de tiempo real diseñados para sistemas empotrados (IoT, dispositivos industriales, sensores). Garantizan respuesta inmediata ante eventos del hardware."},
      {"id":10,"topic":"so","q":"¿Qué sistema operativo móvil está basado en el kernel Linux?","opts":["iOS","Windows Phone","Android","Symbian"],"a":2,"exp":"Android está basado en el kernel Linux. Es el SO móvil más usado en móviles y tablets. iOS está basado en Darwin/Unix y es exclusivo de Apple."},
      {"id":11,"topic":"arq","q":"¿Qué tipo de arquitectura de SO organiza todo el sistema en un único bloque compacto con buen rendimiento pero difícil de mantener?","opts":["Capas","Microkernel","Monolítica","Cliente-servidor"],"a":2,"exp":"La arquitectura monolítica pone todo el SO en un bloque. Tiene buen rendimiento pero es difícil de entender y mantener. Ejemplos: Unix y MS-DOS."},
      {"id":12,"topic":"arq","q":"¿Qué ejemplo de SO usa una arquitectura de capas donde cada capa tiene un nivel de privilegio diferente?","opts":["MS-DOS","Unix","Android","Minix"],"a":2,"exp":"Android usa una arquitectura de capas. El SO se organiza en capas donde cada una tiene un nivel de privilegio diferente y se ejecuta de forma independiente."},
      {"id":13,"topic":"arq","q":"¿Qué arquitectura de SO usa un núcleo mínimo y, si falla, deja el sistema inutilizado?","opts":["Monolítica","Capas","Cliente-servidor","Microkernel"],"a":3,"exp":"La arquitectura microkernel usa un núcleo mínimo. Un fallo en el núcleo deja el sistema inutilizado. Ejemplos: Minix y QNX."},
      {"id":14,"topic":"arq","q":"¿Qué arquitectura de SO implementa los servicios como procesos independientes?","opts":["Monolítica","Capas","Cliente-servidor","Microkernel"],"a":2,"exp":"La arquitectura cliente-servidor implementa los servicios como procesos independientes. Es similar al microkernel en sus ejemplos."},
      {"id":15,"topic":"arq","q":"¿Qué arquitectura de SO simula hardware para ejecutar aplicaciones portables?","opts":["Monolítica","Capas","Microkernel","Máquina virtual"],"a":3,"exp":"La arquitectura de máquina virtual simula hardware, lo que permite ejecutar aplicaciones portables. Ejemplo: Java VM."},
      {"id":16,"topic":"arq","q":"¿Cuál es la capa más interna de la arquitectura de un SO, que interactúa directamente con el hardware?","opts":["Interfaz de usuario","Aplicaciones","Núcleo (Kernel)","System Calls"],"a":2,"exp":"El núcleo (Kernel) es la capa más interna del SO. Interactúa directamente con el hardware y gestiona procesos, memoria, archivos, dispositivos y E/S."},
      {"id":17,"topic":"arq","q":"¿Qué son las System Calls (llamadas al sistema)?","opts":["Aplicaciones de usuario que llaman al servidor","Funciones que las aplicaciones invocan para que el SO realice tareas en su nombre (leer archivos, crear procesos…)","Llamadas telefónicas de soporte técnico del SO","Instrucciones del hardware al SO"],"a":1,"exp":"Las System Calls son funciones que las aplicaciones pueden invocar para que el SO realice tareas en su nombre, como leer/escribir archivos o crear procesos. Forman parte de la capa de servicios del sistema."},
      {"id":18,"topic":"arq","q":"¿Qué es la API del sistema en la arquitectura del SO?","opts":["Una aplicación de usuario para instalar programas","El conjunto de funciones que permite a las aplicaciones solicitar servicios al SO","El núcleo del sistema operativo","La interfaz gráfica del usuario"],"a":1,"exp":"La API del sistema es el conjunto de funciones que permite a las aplicaciones solicitar servicios al SO, como acceso a archivos o gestión de procesos. Forma parte de la capa de servicios que conecta las apps con el núcleo."},
      {"id":19,"topic":"arq","q":"¿Cuáles son las 5 capas de la arquitectura del SO ordenadas de más interna a más externa?","opts":["Usuario → Programas → Interfaz → Servicios → Hardware","Hardware → Kernel → System Calls → Programas del sistema → Aplicaciones de usuario","Aplicaciones → Kernel → Hardware → Sistema → Usuario","Sistema → Hardware → Kernel → Apps → Usuario"],"a":1,"exp":"Las 5 capas de más interna a más externa son: 1) Hardware, 2) Núcleo (Kernel), 3) System Calls, 4) Programas del sistema (shells, utilidades), 5) Aplicaciones de usuario."},
      {"id":20,"topic":"arq","q":"¿Cuáles son las 5 funciones principales del Kernel?","opts":["Gestión de procesos, memoria, sistema de archivos, dispositivos y E/S","Instalación, actualización, configuración, arranque y apagado","Interfaz gráfica, red, impresión, audio y vídeo","Seguridad, red, usuarios, logs y backup"],"a":0,"exp":"Las 5 funciones del Kernel son: gestión de procesos (creación, planificación y terminación), gestión de memoria (paginación/segmentación), gestión del sistema de archivos, gestión de dispositivos (a través de controladores) y gestión de E/S."},
      {"id":21,"topic":"car","q":"¿Qué característica del SO permite editar un documento mientras escuchas música?","opts":["Multiproceso","Multitarea","Multiusuario","Portabilidad"],"a":1,"exp":"La multitarea permite ejecutar varios procesos al mismo tiempo. El ejemplo clásico de los apuntes es editar un documento mientras escuchas música. SO que la implementan: Windows, Linux, macOS."},
      {"id":22,"topic":"car","q":"¿Qué característica del SO permite renderizar un vídeo aprovechando un procesador multinúcleo?","opts":["Multitarea","Multiproceso","Multiusuario","Portabilidad"],"a":1,"exp":"El multiproceso permite usar varios núcleos o procesadores simultáneamente. El ejemplo de los apuntes es renderizar un vídeo en un procesador multicore. SO: Linux, Windows Server."},
      {"id":23,"topic":"car","q":"¿Qué característica del SO permite que varias personas tengan sesiones SSH abiertas simultáneamente en un servidor?","opts":["Multitarea","Multiproceso","Multiusuario","Portabilidad"],"a":2,"exp":"La característica multiusuario permite que varios usuarios accedan simultáneamente al sistema. El ejemplo es un servidor con varias sesiones SSH. SO: Unix, Linux, Windows Server."},
      {"id":24,"topic":"car","q":"¿Qué característica permite que Linux funcione en PCs, servidores y móviles?","opts":["Multitarea","Multiproceso","Multiusuario","Portabilidad"],"a":3,"exp":"La portabilidad permite que el SO sea adaptable a diferente hardware. Linux es el ejemplo más claro: funciona en PC, servidores, móviles, routers y muchos otros dispositivos."},
      {"id":25,"topic":"car","q":"¿Qué diferencia hay entre CLI y GUI?","opts":["CLI es para Linux y GUI es para Windows únicamente","CLI es interfaz de línea de comandos (ej: Bash); GUI es interfaz gráfica (ej: Windows, macOS)","CLI es más lento y GUI es más rápido","No hay diferencia, son lo mismo"],"a":1,"exp":"CLI (Command Line Interface) es la interfaz de línea de comandos, como Bash en Linux. GUI (Graphical User Interface) es la interfaz gráfica, como la de Windows o macOS."},
      {"id":26,"topic":"car","q":"¿Qué son los SO propietarios? Pon un ejemplo.","opts":["Los que se pueden modificar libremente. Ej: Linux","Los que tienen licencia de pago con restricciones. Ej: Windows y macOS","Los que solo funcionan en servidores. Ej: Unix","Los que no tienen interfaz gráfica. Ej: MS-DOS"],"a":1,"exp":"Los SO propietarios tienen licencia de pago y restricciones de uso y modificación. Ejemplos: Windows y macOS. Los libres (Linux, Android) permiten usar, modificar y distribuir el software."},
      {"id":27,"topic":"car","q":"¿Cuáles son las tendencias actuales de los SO según los apuntes?","opts":["Más memoria RAM y procesadores más rápidos","Virtualización, contenedores (Docker), sistemas híbridos (WSL) y enfoque en privacidad, nube y eficiencia energética","Interfaces más coloridas y mejor diseño gráfico","Mayor compatibilidad con impresoras y escáneres"],"a":1,"exp":"Las tendencias actuales según los apuntes son: Virtualización (VMware, VirtualBox), Contenedores (Docker), Sistemas híbridos (WSL) y enfoque en privacidad, nube y eficiencia energética."},
      {"id":28,"topic":"car","q":"¿Qué es WSL en el contexto de los sistemas operativos?","opts":["Windows Security Layer, sistema de seguridad de Windows","Windows Subsystem for Linux, permite ejecutar Linux dentro de Windows","Windows Standard Library, librería estándar de Windows","Wireless System for Laptops, sistema inalámbrico para portátiles"],"a":1,"exp":"WSL (Windows Subsystem for Linux) permite ejecutar un subsistema Linux dentro de Windows, representando la tendencia de sistemas híbridos con compatibilidad cruzada."},
      {"id":29,"topic":"car","q":"¿Para qué sirven los contenedores como Docker?","opts":["Para empaquetar el sistema operativo completo","Para crear aplicaciones portables que funcionan en cualquier entorno sin dependencias del SO anfitrión","Para virtualizar el hardware completo de un ordenador","Para conectar múltiples ordenadores en red"],"a":1,"exp":"Los contenedores como Docker permiten crear aplicaciones portables que llevan sus dependencias incluidas y funcionan en cualquier entorno, compartiendo el kernel del SO anfitrión."},
      {"id":30,"topic":"hw","q":"¿Qué es la idoneidad del hardware?","opts":["La estética del equipo informático","La capacidad del hardware para soportar y ejecutar un SO de manera eficiente","El precio del ordenador en relación con sus prestaciones","La marca del equipo informático"],"a":1,"exp":"La idoneidad del hardware se refiere a la capacidad de un sistema físico para soportar y ejecutar un SO de manera eficiente. Una mala elección puede llevar a problemas de compatibilidad y rendimiento deficiente."},
      {"id":31,"topic":"hw","q":"¿Qué son los drivers o controladores?","opts":["Programas de instalación del SO","Software que permite al SO comunicarse con los componentes hardware (tarjetas gráficas, red, discos…)","Cables de conexión entre componentes","Programas de diagnóstico del sistema"],"a":1,"exp":"Los drivers (controladores) son el software que permite al SO comunicarse con los componentes hardware. Sin los drivers adecuados, los dispositivos no funcionan o lo hacen de forma deficiente."},
      {"id":32,"topic":"hw","q":"¿Qué arquitecturas de procesador deben ser compatibles con el SO instalado?","opts":["Solo x86 de 32 bits","Solo x86_64 de 64 bits","La arquitectura correcta (x86, x86_64, ARM, RISC...) debe coincidir con la del SO","Todas las arquitecturas son siempre compatibles con todos los SO"],"a":2,"exp":"El procesador debe tener una arquitectura compatible con el SO. Las arquitecturas más comunes son x86 (32-bit), x86_64 (64-bit), ARM y RISC. Un SO de 64 bits no funciona en un procesador de 32 bits."},
      {"id":33,"topic":"hw","q":"¿Qué tecnología de CPU es necesaria para ejecutar máquinas virtuales eficientemente?","opts":["Hyper-Threading","Intel VT-x o AMD-V (tecnologías de virtualización)","Turbo Boost","Intel Quick Sync"],"a":1,"exp":"Para ejecutar máquinas virtuales de forma eficiente, el procesador necesita Intel VT-x (Intel) o AMD-V (AMD). Sin ellas, la virtualización es muy lenta o imposible."},
      {"id":34,"topic":"hw","q":"¿Qué ocurre cuando la RAM es insuficiente para el SO?","opts":["El sistema se apaga automáticamente","El SO recurre a la memoria virtual (swap), lo que reduce significativamente el rendimiento","El SO se instala en el procesador","No ocurre nada, el SO gestiona la situación sin problemas"],"a":1,"exp":"Cuando la RAM es insuficiente, el SO recurre a la memoria virtual (swap), que usa parte del disco como RAM temporal. Esto reduce el rendimiento porque el disco es mucho más lento que la RAM."},
      {"id":35,"topic":"hw","q":"¿Qué factor del almacenamiento impacta en la idoneidad del hardware para el SO?","opts":["Solo el color del disco duro","El tipo (HDD/SSD), el tamaño y la velocidad del almacenamiento","Solo la marca del fabricante del disco","Solo si es interno o externo"],"a":1,"exp":"El tipo, tamaño y velocidad del almacenamiento impactan directamente en la idoneidad. El SO necesita espacio mínimo para instalarse y un SSD ofrece mucho mejor rendimiento que un HDD."},
      {"id":36,"topic":"hw","q":"¿Por qué los fabricantes publican los requisitos mínimos de sus SO?","opts":["Por motivos legales obligatorios","Para que los usuarios puedan verificar si su hardware es compatible antes de instalar","Para hacer publicidad del producto","Solo es obligatorio en Linux, no en Windows"],"a":1,"exp":"Los fabricantes publican los requisitos mínimos en sus páginas web para que los usuarios puedan verificar la compatibilidad de su hardware antes de instalar el SO."},
      {"id":37,"topic":"plan","q":"¿Qué es un plan de instalación?","opts":["Un documento legal que firma el usuario antes de instalar","Una planificación estructurada que asegura que el SO se instale correctamente con mínimo impacto en los datos","Un contrato de licencia del software","El manual de usuario del SO"],"a":1,"exp":"El plan de instalación es una planificación bien estructurada que asegura que el SO se instale correctamente, con un impacto mínimo en los datos existentes y con el hardware y software configurados de manera óptima."},
      {"id":38,"topic":"plan","q":"¿Qué recursos de HARDWARE se necesitan según el plan de instalación?","opts":["Solo el ordenador","Ordenador compatible, dispositivo de instalación (USB/DVD) y unidad de respaldo de datos","Solo el USB con la ISO","Solo el disco duro externo"],"a":1,"exp":"Los recursos hardware del plan de instalación son: ordenador compatible con el SO, dispositivo de almacenamiento para la instalación (DVD, USB, red) y unidad de respaldo de datos por si hay que formatear."},
      {"id":39,"topic":"plan","q":"¿Qué recursos de SOFTWARE se necesitan según el plan de instalación?","opts":["Solo la imagen ISO","Imagen ISO del SO, drivers del hardware e (opcionalmente) herramientas de diagnóstico o particionado","Solo los drivers","Solo las herramientas de diagnóstico"],"a":1,"exp":"Los recursos software necesarios son: imagen del SO (ISO) o medio de instalación, drivers y controladores del hardware y, opcionalmente, herramientas de diagnóstico o particionado de disco."},
      {"id":40,"topic":"plan","q":"¿Qué documentación se recomienda tener antes de instalar un SO?","opts":["Solo el contrato de licencia","Manual de instalación oficial, guías de compatibilidad de hardware y plan de respaldo de datos","Solo la factura del ordenador","No se necesita documentación"],"a":1,"exp":"La documentación recomendada es: manual de instalación oficial del SO, guías de compatibilidad de hardware y un plan de respaldo de datos."},
      {"id":41,"topic":"plan","q":"¿Cuál es el PRIMER paso en el proceso de instalación de un SO?","opts":["Instalar los drivers","Configurar la BIOS/UEFI para arrancar desde el medio de instalación","Particionar el disco","Crear cuentas de usuario"],"a":1,"exp":"El primer paso es configurar la BIOS/UEFI para que el ordenador arranque desde el medio de instalación (USB o DVD). Sin este paso, el ordenador arrancará desde el disco duro."},
      {"id":42,"topic":"plan","q":"¿Qué incluye la configuración inicial después de instalar el SO?","opts":["Solo cambiar el fondo de pantalla","Crear cuentas de usuario, instalar drivers, configurar red y actualizaciones, ajustar seguridad e instalar software básico","Solo instalar el antivirus","Solo conectarse a internet"],"a":1,"exp":"La configuración inicial incluye: crear cuentas de usuario y definir permisos, instalar drivers, configurar red y actualizaciones automáticas, ajustar seguridad y antivirus, e instalar software básico (ofimática, navegador)."},
      {"id":43,"topic":"plan","q":"¿Por qué es importante documentar el proceso de instalación del SO?","opts":["No es importante, se puede hacer de memoria","Para registrar incidencias, errores o configuraciones especiales que faciliten la resolución de problemas futuros","Solo para cumplir con la normativa legal","Para poder cobrar más al cliente"],"a":1,"exp":"Documentar es fundamental para registrar todo lo que ocurre durante la instalación: errores, configuraciones especiales, cosas pendientes. Si hay problemas futuros, esta documentación facilita su resolución."},
      {"id":44,"topic":"plan","q":"¿Qué se debe hacer si durante la instalación aparece algo que no entendemos o da error?","opts":["Ignorarlo y continuar","Apuntarlo para configurarlo a posteriori o investigarlo, y documentarlo","Reiniciar el ordenador directamente","Cancelar la instalación y esperar"],"a":1,"exp":"Durante la instalación se debe apuntar todo lo que no esté claro, dé error o necesite configuración posterior, y documentarlo para facilitar la resolución de problemas cuando el sistema esté en marcha."},
      {"id":45,"topic":"plan","q":"¿Qué tipo de SO recomendarías para un servidor universitario con muchos usuarios simultáneos?","opts":["Windows Home","Android","Linux Server o Windows Server por su capacidad multiusuario","macOS"],"a":2,"exp":"Para un servidor con muchos usuarios simultáneos se recomienda Linux Server o Windows Server, ya que están diseñados para entornos multiusuario y gestionan múltiples conexiones y recursos de red de forma eficiente."}
    ]
  },
  {
    id: "test2",
    title: "Test 2",
    subtitle: "Instalación Windows 11, Ventoy y MX Linux",
    color: "#10B981",
    icon: "⚙️",
    questions: [
      {"id":1,"topic":"win","q":"¿Qué edición de Windows 11 está diseñada para usuarios domésticos y uso personal?","opts":["Pro","Enterprise","Home","SE"],"a":2,"exp":"Windows 11 Home está diseñada para usuarios domésticos y uso personal. Incluye acceso a Microsoft Store, Xbox Game Pass, Windows Hello y pantallas táctiles."},
      {"id":2,"topic":"win","q":"¿Qué edición de Windows 11 incluye BitLocker, Hyper-V y Escritorio remoto?","opts":["Home","Pro","SE","IoT"],"a":1,"exp":"Windows 11 Pro incluye BitLocker (cifrado de disco), Hyper-V (virtualización), Escritorio remoto y administración con Azure Active Directory. Pensada para profesionales y pequeñas empresas."},
      {"id":3,"topic":"win","q":"¿Qué edición de Windows 11 incluye el sistema de archivos ReFS para mayor integridad de datos?","opts":["Home","Pro","Pro for Workstations","Enterprise"],"a":2,"exp":"Windows 11 Pro for Workstations incluye ReFS (Resilient File System), optimización para hardware avanzado (multinúcleo), soporte para memoria persistente y redes de alta velocidad."},
      {"id":4,"topic":"win","q":"¿Qué edición de Windows 11 incluye Microsoft Defender Advanced Threat Protection y Windows Autopilot?","opts":["Pro","Pro for Workstations","Enterprise","Education"],"a":2,"exp":"Windows 11 Enterprise está pensada para grandes organizaciones. Incluye Microsoft Defender ATP, Windows Update for Business, Microsoft 365 y Windows Autopilot para implementación masiva."},
      {"id":5,"topic":"win","q":"¿Para quién está diseñada la edición Windows 11 Education?","opts":["Para usuarios domésticos","Para profesionales avanzados","Para colegios, universidades y estudiantes","Para grandes corporaciones"],"a":2,"exp":"Windows 11 Education está diseñada para instituciones educativas y estudiantes. Incluye características similares a Enterprise pero ajustadas al entorno educativo, con herramientas para administrar clases y Microsoft Teams."},
      {"id":6,"topic":"win","q":"¿Qué edición de Windows 11 está optimizada para dispositivos de bajo coste en entornos educativos con interfaz simplificada?","opts":["Home","Education","SE","IoT"],"a":2,"exp":"Windows 11 SE está optimizada para dispositivos de bajo coste en educación. Tiene interfaz simplificada, compatible con apps en la nube y administración centralizada para escuelas."},
      {"id":7,"topic":"win","q":"¿Qué edición de Windows 11 está pensada para cajeros automáticos, sistemas médicos y dispositivos industriales?","opts":["Home","Pro","Enterprise","IoT"],"a":3,"exp":"Windows 11 IoT está diseñada para dispositivos especializados como cajeros automáticos, sistemas médicos o dispositivos industriales. Tiene alta personalización y licencias adaptadas al hardware específico."},
      {"id":8,"topic":"win","q":"¿Qué característica de seguridad incluye Windows 11 Home para autenticar con huella dactilar o reconocimiento facial?","opts":["BitLocker","Hyper-V","Windows Hello","Azure Active Directory"],"a":2,"exp":"Windows Hello es el sistema de autenticación biométrica de Windows que permite iniciar sesión con huella dactilar o reconocimiento facial. Está disponible desde la edición Home."},
      {"id":9,"topic":"win","q":"¿Qué es el PIN de Windows y en qué se diferencia de la contraseña?","opts":["Es igual que la contraseña pero más corto","Es un código vinculado al dispositivo, más rápido y seguro porque no viaja por la red y solo funciona en ese equipo","Es una contraseña que se sincroniza con Microsoft","Es un sistema de reconocimiento facial"],"a":1,"exp":"El PIN de Windows Hello está vinculado al dispositivo (solo funciona en ese equipo), se almacena cifrado con TPM y no viaja por la red. La contraseña puede filtrarse y usarse remotamente; el PIN solo sirve en el dispositivo donde se creó."},
      {"id":10,"topic":"win","q":"¿Qué significa EULA en el contexto de Windows 11?","opts":["European Union License Agreement","End User License Agreement (Acuerdo de licencia de usuario final)","Extended Universal License Application","Easy Update License Authorization"],"a":1,"exp":"EULA significa End User License Agreement, el acuerdo de licencia de usuario final. Es el contrato que el usuario acepta al instalar Windows 11. Implica compromisos legales importantes."},
      {"id":11,"topic":"win","q":"¿Qué dice el apunte sobre la telemetría en Windows 11?","opts":["Se puede deshabilitar completamente y no recopila nada","Windows 11 recopila datos sobre cómo usas el sistema incluso en configuración básica y no puedes deshabilitar completamente esta recopilación","Solo recopila datos si das permiso explícito","La telemetría es opcional y está desactivada por defecto"],"a":1,"exp":"Windows 11 recopila datos de uso (errores y patrones) incluso en configuración más básica. No puedes deshabilitar completamente esta recopilación, lo que genera preocupaciones de privacidad."},
      {"id":12,"topic":"win","q":"¿Qué está prohibido hacer con el software de Windows 11 según la licencia?","opts":["Instalarlo en un ordenador propio","Usarlo para trabajar","Descompilarlo o modificarlo para personalizarlo o entender su funcionamiento","Desinstalarlo si no nos gusta"],"a":2,"exp":"La licencia de Windows 11 prohíbe la ingeniería inversa: está prohibido descompilar o modificar el software. Esto limita a desarrolladores o usuarios avanzados que quieran explorar su funcionamiento."},
      {"id":13,"topic":"lic","q":"¿Qué tipo de licencia de Windows 11 está vinculada al hardware donde se instala y NO es transferible?","opts":["Retail","Por volumen","OEM","Education"],"a":2,"exp":"La licencia OEM está vinculada al hardware donde se instala por primera vez y no se puede transferir. Diseñada para fabricantes como Dell, HP o Lenovo, es más económica que la Retail."},
      {"id":14,"topic":"lic","q":"¿Qué tipo de licencia de Windows 11 es transferible a otro equipo?","opts":["OEM","Por volumen","Retail","IoT"],"a":2,"exp":"La licencia Retail se compra en tiendas físicas o Microsoft Store. Es transferible a otro equipo siempre que se desactive del anterior. Más cara pero más flexible que la OEM."},
      {"id":15,"topic":"lic","q":"¿Qué tipo de licencia de Windows necesitan las empresas para activar múltiples equipos bajo una misma licencia?","opts":["OEM","Retail","Por volumen","Education"],"a":2,"exp":"La licencia por volumen permite a empresas, instituciones educativas o gubernamentales activar múltiples dispositivos bajo una misma licencia. Requiere un contrato específico con Microsoft."},
      {"id":16,"topic":"lic","q":"¿Qué es el software libre?","opts":["Software que no cuesta dinero","Software cuyo código fuente está disponible y que el usuario puede usar, estudiar, modificar y distribuir libremente","Software que viene incluido con el ordenador","Software que funciona sin conexión a internet"],"a":1,"exp":"El software libre garantiza las libertades fundamentales: usar el programa para cualquier propósito, estudiar su funcionamiento, modificarlo y distribuir copias. No significa necesariamente gratuito."},
      {"id":17,"topic":"lic","q":"¿Qué licencia libre utiliza MX Linux para la mayoría de su software?","opts":["Licencia MIT","Licencia BSD","GPL v3 (Licencia Pública General de GNU versión 3)","Creative Commons"],"a":2,"exp":"MX Linux usa la GPL v3 para la mayoría de su software y scripts personalizados. Garantiza que los usuarios puedan usar, modificar y distribuir el software libremente."},
      {"id":18,"topic":"lic","q":"Además de GPL v3, ¿qué otras licencias libres pueden estar presentes en MX Linux por ser derivado de Debian?","opts":["Solo GPL v3, no hay otras","GPLv2, MIT y BSD, dependiendo del software específico","Únicamente MIT","Solo BSD y Apache"],"a":1,"exp":"Al estar basado en Debian, MX Linux hereda múltiples licencias: GPLv2, MIT y BSD, dependiendo del software específico. MX Tools (herramientas propias) se distribuyen bajo GPLv3."},
      {"id":19,"topic":"lic","q":"¿Por qué es importante leer la licencia antes de instalar un SO?","opts":["No es importante, basta con hacer clic en Aceptar","Porque al aceptarla nos comprometemos legalmente con sus términos, igual que al firmar un contrato","Solo es importante para empresas","Para saber el precio del producto"],"a":1,"exp":"Los apuntes comparan aceptar una licencia con firmar un préstamo: debemos ser conscientes a qué nos comprometemos. La mayoría del software comercial está atado a condiciones que debemos cumplir."},
      {"id":20,"topic":"par","q":"¿Cuántas particiones crea Windows 11 automáticamente en un disco GPT?","opts":["2 particiones","3 particiones","4 particiones","6 particiones"],"a":2,"exp":"Windows 11 en un disco GPT crea automáticamente 4 particiones: EFI/ESP (FAT32), MSR (16 MB), Primaria C: (NTFS) y Recuperación (NTFS)."},
      {"id":21,"topic":"par","q":"¿Qué sistema de ficheros usa la partición EFI de Windows 11?","opts":["NTFS","ext4","FAT32","exFAT"],"a":2,"exp":"La partición EFI (ESP) usa FAT32. Es el estándar requerido por UEFI para los archivos de arranque. Tiene entre 100 y 300 MB y está oculta al usuario."},
      {"id":22,"topic":"par","q":"¿Para qué sirve la partición MSR de Windows 11?","opts":["Almacena el SO y aplicaciones","Archivos de arranque UEFI","Usos internos de Windows como gestión de discos dinámicos","Herramientas de recuperación del sistema"],"a":2,"exp":"La partición MSR (Microsoft Reserved Partition) tiene 16 MB y está reservada para usos internos de Windows, como la gestión de discos dinámicos. Está oculta al usuario."},
      {"id":23,"topic":"par","q":"¿Qué herramientas contiene la partición de recuperación de Windows 11?","opts":["Los archivos de arranque UEFI","El sistema operativo completo","WinRE (Windows Recovery Environment) para recuperar el sistema","Los controladores del hardware"],"a":2,"exp":"La partición de recuperación contiene WinRE (Windows Recovery Environment), herramientas para recuperar el sistema cuando hay problemas graves. Tiene entre 500 MB y 1 GB y está oculta."},
      {"id":24,"topic":"par","q":"¿Cuántas particiones crea Windows 11 en un disco MBR?","opts":["4 particiones","3 particiones","2 particiones","1 partición"],"a":2,"exp":"Con MBR, Windows 11 normalmente crea 2 particiones: la primaria C: (NTFS, todo el espacio disponible) y la de recuperación (opcional, NTFS, herramientas WinRE)."},
      {"id":25,"topic":"par","q":"¿Cuál es la diferencia principal entre MBR y GPT?","opts":["MBR es más moderno y seguro que GPT","GPT permite más de 4 particiones primarias y soporta discos de más de 2 TB; MBR tiene máximo 4 particiones y límite de 2 TB","MBR es para Linux y GPT es exclusivo de Windows","No hay diferencia práctica"],"a":1,"exp":"GPT es el esquema moderno: más de 4 particiones primarias y discos mayores de 2 TB. MBR es el antiguo: máximo 4 particiones primarias y límite de 2 TB. GPT requiere UEFI."},
      {"id":26,"topic":"par","q":"¿Qué sistema de ficheros usa la partición raíz (/) en MX Linux?","opts":["FAT32","NTFS","ext4","exFAT"],"a":2,"exp":"La partición raíz (/) en MX Linux usa ext4, que es el sistema de ficheros estándar en la mayoría de distribuciones Linux. Es robusto, rápido y soporta archivos y particiones grandes."},
      {"id":27,"topic":"par","q":"¿Qué punto de montaje tiene la partición EFI en MX Linux?","opts":["/efi","/boot","/boot/efi","/esp"],"a":2,"exp":"La partición EFI se monta en /boot/efi en MX Linux. Usa FAT32 y tiene unos 512 MB. Es la partición que contiene los archivos de arranque UEFI."},
      {"id":28,"topic":"par","q":"¿Cuántas particiones hay en total tras la instalación del examen práctico (disco 70 GB)?","opts":["2 particiones","3 particiones","4 particiones","5 particiones"],"a":2,"exp":"En total hay 4: sda1 (EFI FAT32 ~512 MB), sda2 (raíz / ext4 30 GB), sda3 (/home ext4 35 GB) y sda4 (NTFS 5 GB). La NTFS se crea después con GParted."},
      {"id":29,"topic":"par","q":"¿Por qué la partición NTFS de 5 GB se crea DESPUÉS de la instalación de MX Linux?","opts":["Por preferencia del alumno","Porque el instalador de MX Linux no permite seleccionar NTFS directamente como formato de partición","Porque GParted no funciona durante la instalación","Porque NTFS no es compatible con Linux"],"a":1,"exp":"El instalador de MX Linux no incluye la opción de formatear en NTFS durante la instalación. Por eso hay que crear o formatear esa partición después usando GParted."},
      {"id":30,"topic":"par","q":"¿Qué herramienta gráfica se usa en MX Linux para gestionar particiones después de la instalación?","opts":["fdisk","Disk Manager","GParted","Ventoy"],"a":2,"exp":"GParted es la herramienta gráfica de particionado en Linux. Permite crear, eliminar, redimensionar y formatear particiones con cualquier sistema de ficheros, incluyendo NTFS."},
      {"id":31,"topic":"par","q":"¿Qué comando muestra todas las particiones con su tamaño, tipo y punto de montaje?","opts":["df -Th","inxi -F","lsblk","sudo parted -l"],"a":2,"exp":"lsblk muestra todos los dispositivos de bloque con su nombre, tamaño, tipo y punto de montaje. Es el comando más habitual en el examen práctico."},
      {"id":32,"topic":"par","q":"¿Qué comando muestra información detallada de las particiones incluyendo el tipo de tabla (GPT/MBR)?","opts":["lsblk","df -Th","sudo fdisk -l","inxi -F"],"a":2,"exp":"sudo fdisk -l muestra información detallada de todas las particiones: tipo de tabla (GPT o MBR), tamaño, sectores de inicio y fin, y tipo de cada partición."},
      {"id":33,"topic":"lin","q":"¿Qué es GNU/Linux?","opts":["Un SO propietario de Microsoft","Un SO libre y de código abierto que combina el kernel Linux con las herramientas del proyecto GNU","Una distribución comercial de Unix","Un gestor de arranque para sistemas UEFI"],"a":1,"exp":"GNU/Linux es un SO libre y de código abierto que combina el kernel Linux con las herramientas del proyecto GNU. Es estable, flexible y seguro."},
      {"id":34,"topic":"lin","q":"¿Qué es una distribución de Linux?","opts":["Solo el kernel Linux sin nada más","Una versión completa de GNU/Linux que combina kernel + herramientas GNU + software adicional + gestor de paquetes, diseñada para un uso concreto","Una versión de Windows adaptada para Linux","Solo el entorno gráfico de Linux"],"a":1,"exp":"Una distribución (distro) es una versión completa y personalizada de GNU/Linux. Combina el kernel, las herramientas GNU, software adicional y un gestor de paquetes, diseñada para un tipo de usuario."},
      {"id":35,"topic":"lin","q":"¿Qué distribución de Linux ocupa el número 1 en DistroWatch?","opts":["Ubuntu","Debian","MX Linux","Fedora"],"a":2,"exp":"MX Linux ocupa el nº 1 en DistroWatch, la referencia de popularidad de distros Linux. Es ligera y eficiente, basada en Debian. Fue elegida para el curso porque sus repositorios no están bloqueados por la Conselleria."},
      {"id":36,"topic":"lin","q":"¿Por qué se eligió MX Linux en lugar de Ubuntu en el curso?","opts":["Porque Ubuntu es de pago","Porque los repositorios de Ubuntu están filtrados/bloqueados por la Conselleria en los centros educativos, lo que impide instalar y actualizar software","Porque Ubuntu no tiene entorno gráfico","Porque MX Linux tiene más programas"],"a":1,"exp":"Los repositorios de Ubuntu están filtrados por la Conselleria de Educació en los centros educativos valencianos, generando problemas para instalar y actualizar software. MX Linux (basado en Debian) no tiene este problema."},
      {"id":37,"topic":"lin","q":"¿Qué es el GRUB?","opts":["Un sistema de archivos de Linux","El gestor de arranque (GRand Unified Bootloader) que permite iniciar el SO y elegir entre varios sistemas instalados","Una herramienta de particionado de disco","Un tipo de licencia de software libre"],"a":1,"exp":"GRUB (GRand Unified Bootloader) es el gestor de arranque de MX Linux. Es lo primero que se ejecuta al encender el ordenador y permite seleccionar qué sistema operativo arrancar."},
      {"id":38,"topic":"lin","q":"¿Con qué tipos de firmware es compatible GRUB?","opts":["Solo BIOS","Solo UEFI","BIOS y UEFI","Solo sistemas Linux con kernel reciente"],"a":2,"exp":"GRUB es compatible tanto con BIOS (sistemas antiguos) como con UEFI (sistemas modernos). También puede arrancar múltiples SO: MX Linux, Windows u otras distros Linux."},
      {"id":39,"topic":"lin","q":"¿Qué permite GRUB además de iniciar el SO seleccionado?","opts":["Solo arrancar el SO, nada más","Editar parámetros del kernel en el arranque, soporte para menús gráficos y configuraciones personalizadas","Instalar software durante el arranque","Formatear el disco durante el arranque"],"a":1,"exp":"GRUB permite editar parámetros del kernel en el arranque y tiene soporte para menús gráficos y configuraciones personalizadas. Es muy flexible y potente."},
      {"id":40,"topic":"lin","q":"¿Qué diferencia hay entre BIOS y UEFI?","opts":["Son exactamente lo mismo con distinto nombre","BIOS es el firmware antiguo que trabaja con MBR; UEFI es el moderno, más rápido, compatible con GPT y permite Secure Boot","BIOS es para Linux y UEFI para Windows","UEFI es más lento pero más seguro"],"a":1,"exp":"BIOS es el firmware antiguo: trabaja con MBR. UEFI es el sucesor moderno: más rápido, compatible con GPT, soporta discos de más de 2 TB y permite Secure Boot."},
      {"id":41,"topic":"lin","q":"¿Puede el instalador de MX Linux crear particiones NTFS directamente?","opts":["Sí, es una opción del instalador gráfico","No, hay que crearlas después con GParted u otra herramienta","Sí, pero solo en discos MBR","No, NTFS no es compatible con Linux en ningún caso"],"a":1,"exp":"El instalador de MX Linux no permite seleccionar NTFS como formato. Si se necesita una partición NTFS hay que crearla después con GParted. NTFS sí es compatible con Linux."},
      {"id":42,"topic":"lin","q":"¿Cuál es el nombre de la máquina virtual según el enunciado del examen práctico?","opts":["MX_LINUX_EXAMEN","LIN_EX_TUNOMBRE","VM_MX_LINUX_SMR","LINUX_1SMR_EXAMEN"],"a":1,"exp":"Según el enunciado del examen práctico, la máquina virtual debe llamarse LIN_EX_TUNOMBRE, sustituyendo TUNOMBRE por el nombre real del alumno."},
      {"id":43,"topic":"lin","q":"¿Qué tamaño debe tener el disco de la máquina virtual del examen práctico?","opts":["50 GB","60 GB","70 GB","80 GB"],"a":2,"exp":"El disco de la máquina virtual debe ser de 70 GB: EFI (~512 MB), raíz / (30 GB ext4), /home (35 GB ext4) y partición adicional (5 GB NTFS)."},
      {"id":44,"topic":"ven","q":"¿Qué es Ventoy?","opts":["Un sistema operativo ligero para ordenadores antiguos","Una herramienta que convierte un pendrive en un dispositivo multiboot para arrancar múltiples ISOs sin reformatear","Un gestor de arranque alternativo al GRUB","Una distribución de Linux basada en Debian"],"a":1,"exp":"Ventoy convierte un pendrive en un dispositivo multiboot. Permite almacenar múltiples ISOs en el mismo USB y arrancar cualquiera sin necesidad de formatearlo cada vez."},
      {"id":45,"topic":"ven","q":"¿Cuál es el primer paso para instalar Ventoy en Linux según los apuntes?","opts":["Descargar la ISO de MX Linux","Formatear el pendrive en FAT32","Conectar el pendrive y ejecutar sudo parted -l para detectar su ruta","Instalar Ventoy desde el gestor de paquetes"],"a":2,"exp":"El primer paso es conectar el pendrive y ejecutar sudo parted -l para detectar la ruta asignada al USB (normalmente /dev/sdb)."},
      {"id":46,"topic":"ven","q":"¿Cómo se descarga Ventoy para usarlo en Linux?","opts":["Desde la Microsoft Store","Descargando la versión para Linux desde la web oficial de Ventoy","Usando el comando apt install ventoy","Viene incluido en MX Linux por defecto"],"a":1,"exp":"Ventoy se descarga desde su web oficial seleccionando la versión para Linux. No está en los repositorios estándar de MX Linux."},
      {"id":47,"topic":"ven","q":"¿Qué ventaja principal ofrece Ventoy frente a las herramientas tradicionales de creación de USB bootable?","opts":["Es más rápido en copiar archivos","Permite tener múltiples ISOs en el mismo pendrive y arrancar cualquiera sin reformatearlo cada vez","Tiene una interfaz gráfica más bonita","Es compatible con más sistemas de ficheros"],"a":1,"exp":"Con herramientas tradicionales (Rufus, Etcher) hay que reformatear el USB para cambiar la ISO. Con Ventoy simplemente copias las ISOs como si fueran archivos y arrancas la que quieras."},
      {"id":48,"topic":"ven","q":"¿Qué comando se usa en Linux para identificar la ruta del pendrive antes de instalar Ventoy?","opts":["lsblk","sudo fdisk -l","sudo parted -l","df -Th"],"a":2,"exp":"El comando sudo parted -l se usa para detectar la ruta que se le asigna al pendrive (normalmente /dev/sdb). Es el paso 3 del proceso de instalación de Ventoy según los apuntes."},
      {"id":49,"topic":"ven","q":"¿Por qué es importante hacer una copia de seguridad antes de instalar un SO?","opts":["No es importante si el disco está vacío","Porque durante la instalación puede ser necesario formatear el disco, perdiendo todos los datos existentes","Solo si el SO es Linux, Windows lo protege automáticamente","Para cumplir con la normativa de la empresa"],"a":1,"exp":"Los apuntes mencionan 'Es momento del por si...' antes de instalar. La instalación puede requerir formatear el disco. Una copia de seguridad previene la pérdida de datos."},
      {"id":50,"topic":"ven","q":"¿Qué significa que Ventoy es un dispositivo multiboot?","opts":["Que arranca más rápido que un USB normal","Que puede arrancar múltiples sistemas operativos diferentes desde el mismo USB","Que tiene más memoria que un USB convencional","Que funciona tanto en Windows como en Linux"],"a":1,"exp":"Multiboot significa que desde un único USB se pueden arrancar múltiples sistemas operativos. Ventoy muestra un menú con todas las ISOs disponibles y el usuario elige cuál arrancar."}
    ]
  },
  {
    id: "test3",
    title: "Test 3",
    subtitle: "Post-instalación, Comandos, Seguridad y Selección de SO",
    color: "#F59E0B",
    icon: "🔐",
    questions: [
      {"id":1,"topic":"post","q":"¿Qué herramienta de Windows permite ver y gestionar los controladores de todos los componentes hardware instalados?","opts":["Panel de control clásico","Administrador de dispositivos","Explorador de archivos","Configuración de Windows"],"a":1,"exp":"El Administrador de dispositivos permite ver todos los controladores instalados y detectar si algún componente no funciona correctamente (símbolo de aviso). Desde ahí se pueden actualizar o cambiar los drivers."},
      {"id":2,"topic":"post","q":"¿Cómo se verifican los controladores hardware en Windows 11 después de instalar?","opts":["Con el comando inxi -F","Desde el Administrador de dispositivos","Usando GParted","Con el comando lsblk"],"a":1,"exp":"En Windows 11 se verifica el estado de los controladores desde el Administrador de dispositivos. Permite ver qué drivers se están usando y actualizarlos o cambiarlos."},
      {"id":3,"topic":"post","q":"¿Qué dos métodos se mencionan en los apuntes para verificar el hardware en MX Linux?","opts":["fdisk y lsblk","Administrador de dispositivos y Panel de control","Información del sistema (herramienta gráfica) e inxi -F (comando de terminal)","GParted y Ventoy"],"a":2,"exp":"En MX Linux se puede verificar el hardware desde la herramienta gráfica 'Información del sistema' o usando el comando inxi -F en la terminal, que muestra información completa del hardware."},
      {"id":4,"topic":"post","q":"¿Qué muestra el comando inxi -F?","opts":["Solo las particiones del disco","Información completa del hardware: kernel, CPU, RAM, disco, gráfica, red, batería y más","Solo los procesos en ejecución","Solo la versión del SO instalado"],"a":1,"exp":"El comando inxi -F muestra información completa del sistema: versión del kernel, CPU, RAM, disco, tarjeta gráfica y drivers, conexiones de red y batería. Muy útil para verificar que todo funciona tras la instalación."},
      {"id":5,"topic":"post","q":"¿Qué son los controladores (drivers) y por qué son importantes tras la instalación?","opts":["Son programas de ofimática","Son el software que permite al SO comunicarse con los componentes hardware. Sin ellos los dispositivos no funcionan o lo hacen mal","Son las actualizaciones del SO","Son los archivos de configuración del usuario"],"a":1,"exp":"Los controladores (drivers) son el software que permite al SO comunicarse con los componentes hardware (tarjetas gráficas, red, discos...). Tras la instalación es fundamental verificar que todos están correctamente instalados."},
      {"id":6,"topic":"post","q":"¿Cuándo se dice que un equipo está 'en producción'?","opts":["Cuando está siendo ensamblado en fábrica","Cuando ya está siendo usado activamente por los usuarios para su trabajo habitual","Cuando está en el proceso de instalación del SO","Cuando está siendo testeado por el técnico"],"a":1,"exp":"Un equipo está 'en producción' cuando ya está en funcionamiento y siendo usado por los usuarios para sus tareas habituales. Antes se realiza toda la configuración, instalación y verificación."},
      {"id":7,"topic":"post","q":"¿Por qué es importante actualizar el SO antes de ponerlo en producción?","opts":["No es importante hacerlo antes, se puede hacer después","Porque actualiza el software a la versión más actual, corrige fallos de seguridad y mejora las aplicaciones con mínimo riesgo","Solo es importante en Linux, no en Windows","Para poder instalar más programas"],"a":1,"exp":"Actualizar antes de producción es fundamental para la seguridad: parcheará vulnerabilidades conocidas y tendrá las últimas características. El riesgo es mínimo porque si algo falla, los usuarios aún no están trabajando en ese equipo."},
      {"id":8,"topic":"post","q":"¿Qué opción de Windows 11 permite configurar cómo se realizarán las actualizaciones futuras?","opts":["Panel de control clásico","Opciones avanzadas dentro de Windows Update","Administrador de dispositivos","Administrador de tareas"],"a":1,"exp":"En Windows 11 se puede configurar el comportamiento de las actualizaciones futuras desde 'Opciones avanzadas' dentro de Windows Update, incluyendo programación de reinicios y actualizaciones de otros productos Microsoft."},
      {"id":9,"topic":"post","q":"¿En qué apartado de MX Linux se configura el comportamiento de las actualizaciones?","opts":["Configuración → Sistema","Preferencias → Actualización del sistema","Administrador de dispositivos","Panel de control"],"a":1,"exp":"Según los apuntes, en MX Linux las opciones sobre las actualizaciones del equipo se configuran desde el apartado de 'Preferencias'."},
      {"id":10,"topic":"cmd","q":"¿Qué muestra el comando df -Th?","opts":["Las particiones con su nombre y tipo de tabla","El espacio libre y usado en todas las particiones montadas junto con el tipo de sistema de ficheros","La información completa del hardware","Los procesos activos del sistema"],"a":1,"exp":"df -Th muestra el espacio libre y utilizado en todas las particiones montadas. -T muestra el tipo de sistema de ficheros y -h muestra los tamaños en formato legible (MB, GB)."},
      {"id":11,"topic":"cmd","q":"¿Qué muestra el comando lsblk?","opts":["El espacio libre en disco","Todos los dispositivos de bloque (discos y particiones) con nombre, tamaño, tipo y punto de montaje","La información del hardware completo","Las actualizaciones disponibles"],"a":1,"exp":"lsblk (List Block Devices) lista todos los dispositivos de bloque del sistema con nombre, tamaño, tipo y punto de montaje. Esencial para conocer el esquema de particionado."},
      {"id":12,"topic":"cmd","q":"¿Cuál es la diferencia entre lsblk y df -Th?","opts":["Son exactamente iguales","lsblk muestra todos los dispositivos de bloque aunque no estén montados; df -Th muestra solo las particiones montadas con su espacio usado","lsblk es solo para Linux y df -Th solo para Windows","df -Th es más moderno y reemplaza a lsblk"],"a":1,"exp":"lsblk muestra todos los dispositivos de bloque (incluyendo los no montados) con estructura jerárquica. df -Th muestra solo las particiones montadas con información de espacio libre y tipo de sistema de ficheros."},
      {"id":13,"topic":"cmd","q":"¿Qué comando se usa para instalar software en MX Linux (basado en Debian)?","opts":["yum install nombre","rpm -i nombre","sudo apt install nombre","sudo snap install nombre"],"a":2,"exp":"MX Linux usa el gestor de paquetes APT (basado en Debian). El comando es sudo apt install nombre_del_paquete. Se necesita sudo porque requiere permisos de administrador."},
      {"id":14,"topic":"cmd","q":"¿Qué comando actualiza la lista de paquetes disponibles en MX Linux?","opts":["sudo apt upgrade","sudo apt update","sudo apt install --update","sudo freshclam"],"a":1,"exp":"sudo apt update actualiza la lista de paquetes disponibles en los repositorios. Es distinto de sudo apt upgrade, que instala las actualizaciones. Hay que ejecutar apt update antes de apt upgrade."},
      {"id":15,"topic":"cmd","q":"¿Qué hace el comando sudo apt upgrade?","opts":["Instala nuevos programas","Actualiza todos los paquetes instalados a sus versiones más recientes","Elimina paquetes innecesarios","Reinstala el sistema operativo"],"a":1,"exp":"sudo apt upgrade descarga e instala las actualizaciones de todos los paquetes instalados. Primero hay que ejecutar sudo apt update para actualizar la lista de repositorios."},
      {"id":16,"topic":"cmd","q":"¿Qué hace el comando sudo systemctl enable nombre_servicio?","opts":["Inicia el servicio solo una vez","Activa el servicio para que se inicie automáticamente cada vez que arranque el sistema","Detiene el servicio permanentemente","Desinstala el servicio"],"a":1,"exp":"sudo systemctl enable activa un servicio para que se inicie automáticamente en cada arranque. Por ejemplo, sudo systemctl enable clamav-daemon activa el antivirus ClamAV en segundo plano."},
      {"id":17,"topic":"cmd","q":"¿Qué comando se usa para crear o editar un archivo de texto en la terminal de Linux?","opts":["touch nombre_archivo","cat nombre_archivo","nano nombre_archivo","ls nombre_archivo"],"a":2,"exp":"El comando nano nombre_archivo abre el editor de texto nano. Si el archivo no existe, lo crea al guardar. Ctrl+O para guardar y Ctrl+X para salir."},
      {"id":18,"topic":"cmd","q":"¿Qué muestra el comando sudo parted -l?","opts":["El espacio libre en cada partición","Las particiones del disco con información detallada incluyendo el tipo de tabla GPT/MBR","Los archivos del directorio raíz","Los procesos del sistema"],"a":1,"exp":"sudo parted -l muestra las particiones de todos los discos con información detallada: tipo de tabla (GPT/MBR), nombre, inicio, fin, tamaño, sistema de ficheros y banderas."},
      {"id":19,"topic":"cmd","q":"¿Qué hace el comando sudo fdisk -l?","opts":["Formatea un disco","Muestra información detallada de todas las particiones del sistema incluyendo sectores y tipo","Elimina todas las particiones","Lista los archivos del sistema"],"a":1,"exp":"sudo fdisk -l muestra información detallada de todas las particiones: tipo de tabla (GPT o MBR), tamaño del disco, sectores, sector de inicio y fin, tamaño y tipo de cada partición."},
      {"id":20,"topic":"cmd","q":"¿Qué hace el comando free -h?","opts":["Muestra los archivos eliminados recientemente","Muestra el estado actual de uso de la memoria RAM y la swap en formato legible","Libera la memoria RAM del sistema","Muestra el espacio libre en disco"],"a":1,"exp":"free -h muestra el estado de la memoria RAM y la swap: total, usado, libre, compartido, caché y disponible. La opción -h muestra los valores en formato legible (MB, GB)."},
      {"id":21,"topic":"act","q":"¿Qué ventajas tiene actualizar el SO ANTES de ponerlo en producción?","opts":["Ninguna, es mejor no actualizar","Parchear problemas de seguridad y tener las últimas características con mínimo riesgo","Solo mejora la velocidad del sistema","Solo sirve para instalar nuevas aplicaciones"],"a":1,"exp":"Actualizar antes de producción: parchea posibles problemas de seguridad del SO y proporciona las últimas características. El riesgo es mínimo porque los usuarios no están usando el equipo todavía."},
      {"id":22,"topic":"act","q":"¿Qué inconvenientes puede tener actualizar el SO ANTES de ponerlo en producción?","opts":["Puede perder todos los datos","En principio ninguno grave; como máximo algún software adicional puede no funcionar, pero los usuarios no se ven afectados porque el equipo aún no está en producción","Puede cambiar la licencia del SO","El SO puede desinstalarse"],"a":1,"exp":"Antes de la producción los inconvenientes son mínimos. Como máximo, una actualización incorrecta puede hacer que algún software no funcione, pero como el equipo aún no está en producción, el usuario no se ve afectado."},
      {"id":23,"topic":"act","q":"¿Qué inconveniente tiene actualizar el SO cuando ya está EN producción?","opts":["Las actualizaciones se vuelven más lentas","Puede inutilizar el equipo si la actualización es incorrecta, afectando directamente al trabajo de los usuarios","El SO cambia de versión automáticamente","Se pierden las configuraciones del usuario"],"a":1,"exp":"El principal inconveniente de actualizar en producción es que una actualización incorrecta puede inutilizar el equipo, afectando directamente al trabajo de los usuarios. Hay que planificar las actualizaciones y hacer copias de seguridad."},
      {"id":24,"topic":"act","q":"¿Cuál es la recomendación general sobre actualizar antes de poner un equipo en producción?","opts":["No se debe actualizar nunca antes","Siempre se debe actualizar tanto el SO como todo el software adicional para tener las últimas versiones y evitar agujeros de seguridad","Solo actualizar el SO, no las aplicaciones","Solo actualizar si el fabricante lo requiere"],"a":1,"exp":"Siempre se debe actualizar el SO y todo el software antes de la producción para tener las últimas versiones y, entre otras cosas, evitar agujeros de seguridad."},
      {"id":25,"topic":"sec","q":"¿Cuál es el antivirus de código abierto más popular para Linux?","opts":["Norton Linux","Avast para Linux","ClamAV","Kaspersky Linux Security"],"a":2,"exp":"ClamAV es el antivirus de código abierto más popular para Linux. Es gratuito y está disponible en los repositorios de MX Linux."},
      {"id":26,"topic":"sec","q":"¿Qué comando instala ClamAV y su daemon en MX Linux?","opts":["sudo apt install antivirus","sudo apt install clamav clamav-daemon","sudo yum install clamav","apt-get clamav --force"],"a":1,"exp":"ClamAV se instala con sudo apt install clamav clamav-daemon. El paquete clamav-daemon permite que el antivirus funcione como servicio en segundo plano."},
      {"id":27,"topic":"sec","q":"¿Qué comando actualiza la base de datos de virus de ClamAV?","opts":["sudo clamav --update","sudo clamscan --update","sudo freshclam","sudo apt update clamav"],"a":2,"exp":"sudo freshclam actualiza la base de datos de definiciones de virus de ClamAV. Es importante ejecutarlo antes de hacer un análisis para tener las últimas definiciones."},
      {"id":28,"topic":"sec","q":"¿Qué comando realiza un análisis recursivo del directorio /home con ClamAV?","opts":["sudo clamav /home","sudo clamscan /home","sudo clamscan -r /home","sudo freshclam -r /home"],"a":2,"exp":"sudo clamscan -r /home analiza recursivamente (-r) todos los archivos y subdirectorios de /home. Sin -r solo analiza la carpeta raíz, no los subdirectorios."},
      {"id":29,"topic":"sec","q":"¿Cómo se activa ClamAV para que funcione automáticamente en segundo plano?","opts":["sudo clamav --daemon","sudo clamscan --enable","sudo systemctl enable clamav-daemon","sudo apt enable clamav"],"a":2,"exp":"sudo systemctl enable clamav-daemon activa el servicio para que se inicie automáticamente en segundo plano cada vez que arranca el sistema."},
      {"id":30,"topic":"sec","q":"¿Qué es la autenticación de doble factor (2FA)?","opts":["Usar dos contraseñas diferentes en el mismo inicio de sesión","Un método que requiere dos formas distintas de verificación (algo que sabes + algo que tienes)","Cambiar la contraseña dos veces al mes","Un sistema que usa dos pantallas para mayor seguridad"],"a":1,"exp":"El doble factor (2FA) requiere dos formas distintas de verificación: algo que sabes (contraseña/PIN) y algo que tienes (código de app, SMS, dispositivo físico). Hace mucho más difícil el acceso no autorizado."},
      {"id":31,"topic":"sec","q":"¿Por qué se considera que la contraseña es la peor opción de autenticación?","opts":["Porque es muy larga y difícil de escribir","Porque puede ser robada, adivinada por fuerza bruta o filtrada en brechas de seguridad sin que el usuario lo sepa","Porque Windows ya no la soporta","Porque es demasiado fácil de recordar"],"a":1,"exp":"La contraseña es vulnerable porque puede ser robada mediante phishing, adivinada por fuerza bruta o filtrada en brechas de datos. El doble factor añade una capa de seguridad que protege incluso si roban la contraseña."},
      {"id":32,"topic":"sec","q":"¿Qué aplicación de doble factor se configura en Windows 11 en los ejercicios del curso?","opts":["Google Authenticator","Authy","Microsoft Authenticator","LastPass"],"a":2,"exp":"En Windows 11 se configura Microsoft Authenticator como método de doble factor. También se pueden usar SMS, llamadas, notificaciones push o el teléfono como llave de seguridad física."},
      {"id":33,"topic":"sec","q":"¿Qué aplicación de doble factor se instala en MX Linux en los ejercicios del curso?","opts":["Microsoft Authenticator","Authy","Google Authenticator (libpam-google-authenticator)","LastPass"],"a":2,"exp":"En MX Linux se instala Google Authenticator mediante el paquete libpam-google-authenticator. Se configura con el comando google-authenticator, que genera un código QR para escanear con la app del móvil."},
      {"id":34,"topic":"sec","q":"¿Qué comando instala Google Authenticator en MX Linux?","opts":["sudo apt install google-authenticator","sudo apt install libpam-google-authenticator","sudo snap install google-authenticator","sudo apt install 2fa-tools"],"a":1,"exp":"El paquete correcto es libpam-google-authenticator. Se instala con sudo apt install libpam-google-authenticator y se configura con el comando google-authenticator."},
      {"id":35,"topic":"sec","q":"¿Por qué el ping de Linux a Windows puede no funcionar por defecto?","opts":["Porque Linux y Windows no se pueden comunicar en red","El firewall de Windows bloquea por defecto el tráfico ICMP (ping) entrante","La dirección IP es incorrecta por defecto","El adaptador de red debe ser NAT, no puente"],"a":1,"exp":"Por defecto el firewall de Windows bloquea el tráfico ICMP entrante (ping). Para que el ping desde Linux a Windows funcione hay que crear una regla en el firewall de Windows que permita el ICMP."},
      {"id":36,"topic":"sec","q":"¿Qué configuración de adaptador de red permite que la MV Windows y el equipo anfitrión Linux estén en la misma red?","opts":["NAT","Solo anfitrión","Adaptador puente (bridge)","Red interna"],"a":2,"exp":"El adaptador puente (bridge) conecta la MV directamente a la red física, como si fuera un equipo más. Permite que la MV tenga su propia IP y pueda comunicarse con el equipo anfitrión y otros equipos de la red."},
      {"id":37,"topic":"sel","q":"¿Qué SO recomendarías para un PC con 4 GB de RAM que se usará para navegación y ofimática básica?","opts":["Windows 11","macOS","Una distribución Linux ligera","Windows Server"],"a":2,"exp":"Con 4 GB de RAM se recomienda Linux porque consume menos recursos que Windows 10/11, garantizando un rendimiento fluido para tareas básicas."},
      {"id":38,"topic":"sel","q":"¿Qué SO recomendarías para un servidor con presupuesto limitado?","opts":["Windows Server","macOS Server","Ubuntu Server o Debian","MX Linux Desktop"],"a":2,"exp":"Para servidores con presupuesto limitado se recomiendan Ubuntu Server o Debian. Son gratuitas, estables, seguras y de código abierto."},
      {"id":39,"topic":"sel","q":"¿Qué SO recomendarías para un diseñador gráfico que necesita usar Adobe Photoshop y After Effects?","opts":["Linux con GIMP como alternativa","Windows 11 o macOS","MX Linux con Wine","Ubuntu Server"],"a":1,"exp":"Para Adobe Photoshop y After Effects se necesita Windows 11 o macOS, ya que estos programas no funcionan nativamente en Linux."},
      {"id":40,"topic":"sel","q":"¿Qué SO recomendarías para un portátil muy antiguo con 2 GB de RAM y procesador Intel Atom?","opts":["Windows 11","Windows 10","Lubuntu o Puppy Linux","Ubuntu Desktop"],"a":2,"exp":"Para hardware muy limitado (2 GB RAM, Intel Atom) se recomiendan distribuciones muy ligeras como Lubuntu o Puppy Linux, con entornos de escritorio mínimos como LXQt."},
      {"id":41,"topic":"sel","q":"¿Qué tipo de SO recomendarías para un dispositivo embebido que controla sensores de iluminación en tiempo real?","opts":["Windows IoT","Linux Desktop","RTOS como FreeRTOS o Zephyr","macOS Embedded"],"a":2,"exp":"Para dispositivos embebidos con control en tiempo real se recomienda un RTOS (FreeRTOS o Zephyr). Garantizan respuesta inmediata, son ligeros y de bajo consumo."},
      {"id":42,"topic":"sel","q":"¿Qué SO recomendarías para alguien que quiere jugar videojuegos de alto rendimiento?","opts":["Linux con Steam","macOS","Windows 11","ChromeOS"],"a":2,"exp":"Para gaming de alto rendimiento se recomienda Windows 11 por su máxima compatibilidad (la mayoría de juegos están diseñados para Windows), DirectX/Direct3D y drivers optimizados."},
      {"id":43,"topic":"sel","q":"¿Qué SO recomendarías para alguien que necesita máxima privacidad y anonimato en sus comunicaciones?","opts":["Windows 11 con VPN","macOS con FileVault","Tails o Qubes OS","Ubuntu con antivirus"],"a":2,"exp":"Para máxima privacidad se recomiendan Tails (amnésico, fuerza tráfico por Tor) o Qubes OS (basado en virtualización para máximo aislamiento)."},
      {"id":44,"topic":"sel","q":"¿Cuál es una razón OBJETIVA para elegir Windows 11 frente a MX Linux?","opts":["Estoy más acostumbrado a Windows","La interfaz de Windows es más bonita","Necesito aplicaciones que solo existen para Windows o hardware con drivers solo para Windows","Windows es más fácil de usar"],"a":2,"exp":"Las razones deben ser objetivas. Razones objetivas: necesitar aplicaciones exclusivas de Windows (Adobe, AutoCAD, juegos específicos) o hardware con drivers solo disponibles para Windows."},
      {"id":45,"topic":"sel","q":"¿Cuál es una razón OBJETIVA para elegir MX Linux frente a Windows 11?","opts":["El pingüino de Linux es más simpático","Linux tiene mejor interfaz gráfica","MX Linux es gratuito, consume menos recursos, ofrece mayor privacidad y no hay términos de licencia restrictivos que aceptar","Prefiero el software libre en general"],"a":2,"exp":"Razones objetivas para MX Linux: es completamente gratuito, consume menos recursos (hardware antiguo), mayor privacidad (sin telemetría obligatoria) y no hay términos de licencia restrictivos."}
    ]
  }
];

const TOPIC_LABELS = {
  so: "Sistemas Operativos", arq: "Arquitectura", car: "Características",
  hw: "Hardware", plan: "Plan de instalación", win: "Windows 11",
  lic: "Licencias", par: "Particionado", lin: "Linux/MX Linux",
  ven: "Ventoy", post: "Post-instalación", cmd: "Comandos",
  act: "Actualizaciones", sec: "Seguridad", sel: "Selección de SO"
};

export default function App() {
  const [screen, setScreen] = useState("home"); // home | test | results
  const [selectedTest, setSelectedTest] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const startTest = (test) => {
    setSelectedTest(test);
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
    setConfirmed(false);
    setShowAll(false);
    setScreen("test");
  };

  const handleSelect = (idx) => {
    if (confirmed) return;
    setSelected(idx);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    setAnswers(prev => ({ ...prev, [currentQ]: selected }));
    setConfirmed(true);
  };

  const handleNext = () => {
    const q = selectedTest.questions;
    if (currentQ < q.length - 1) {
      setCurrentQ(c => c + 1);
      setSelected(answers[currentQ + 1] !== undefined ? answers[currentQ + 1] : null);
      setConfirmed(answers[currentQ + 1] !== undefined);
    } else {
      setScreen("results");
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(c => c - 1);
      setSelected(answers[currentQ - 1] !== undefined ? answers[currentQ - 1] : null);
      setConfirmed(answers[currentQ - 1] !== undefined);
    }
  };

  const getScore = () => {
    if (!selectedTest) return 0;
    return selectedTest.questions.filter((q, i) => answers[i] === q.a).length;
  };

  const getPct = () => {
    if (!selectedTest) return 0;
    return Math.round((getScore() / selectedTest.questions.length) * 100);
  };

  const tc = selectedTest?.color || "#3B82F6";

  // --- HOME ---
  if (screen === "home") return (
    <div style={{ minHeight: "100vh", background: "#0f1117", color: "#e2e8f0", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", padding: "0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #1a1d27; } ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.4) !important; }
        .opt-btn { transition: all 0.15s ease; cursor: pointer; }
        .opt-btn:hover { filter: brightness(1.1); }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.6; } }
        .fade-in { animation: fadeIn 0.3s ease; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "48px 20px 80px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#1a1d27", border: "1px solid #2a2d3a", borderRadius: 100, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} className="pulse"></span>
            SMR · Sistemas Operativos
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 700, margin: "0 0 12px", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Tests de repaso
          </h1>
          <p style={{ fontSize: 16, color: "#64748b", margin: 0, maxWidth: 460, marginLeft: "auto", marginRight: "auto" }}>
            Selecciona un test para empezar. Cada uno cubre una unidad temática distinta.
          </p>
        </div>

        {/* Test cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {TESTS_DATA.map((test) => (
            <div key={test.id} className="card-hover" onClick={() => startTest(test)}
              style={{ background: "#1a1d27", border: `1px solid #2a2d3a`, borderRadius: 16, padding: 28, position: "relative", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: test.color, borderRadius: "16px 16px 0 0" }}></div>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{test.icon}</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: test.color, fontWeight: 500, letterSpacing: "0.08em", marginBottom: 6, textTransform: "uppercase" }}>{test.title}</div>
              <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 20px", lineHeight: 1.35, color: "#e2e8f0" }}>{test.subtitle}</h2>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#64748b" }}>{test.questions.length} preguntas</span>
                <div style={{ background: test.color, color: "#fff", fontSize: 12, fontWeight: 600, padding: "5px 14px", borderRadius: 100 }}>
                  Empezar →
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, textAlign: "center", fontSize: 13, color: "#334155" }}>
          Cada pregunta tiene explicación detallada al responder
        </div>
      </div>
    </div>
  );

  // --- TEST ---
  if (screen === "test" && selectedTest) {
    const q = selectedTest.questions[currentQ];
    const total = selectedTest.questions.length;
    const progress = ((currentQ + 1) / total) * 100;
    const isCorrect = confirmed && selected === q.a;
    const isWrong = confirmed && selected !== q.a;
    const answered = Object.keys(answers).length;

    return (
      <div style={{ minHeight: "100vh", background: "#0f1117", color: "#e2e8f0", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
          * { box-sizing: border-box; }
          .opt-btn { transition: all 0.15s ease; cursor: pointer; border: none; width: 100%; text-align: left; }
          .opt-btn:hover:not(:disabled) { filter: brightness(1.08); }
          .fade-in { animation: fadeIn 0.25s ease; }
          @keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
          ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: #1a1d27; } ::-webkit-scrollbar-thumb { background: #2d3148; border-radius: 3px; }
        `}</style>

        {/* Top bar */}
        <div style={{ background: "#141620", borderBottom: "1px solid #1e2130", padding: "12px 20px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 10 }}>
          <button onClick={() => setScreen("home")} style={{ background: "none", border: "1px solid #2a2d3a", color: "#94a3b8", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13 }}>← Salir</button>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b" }}>
              <span style={{ fontFamily: "'DM Mono', monospace" }}>{selectedTest.title}</span>
              <span>{currentQ + 1} / {total}</span>
            </div>
            <div style={{ background: "#1e2130", borderRadius: 100, height: 4 }}>
              <div style={{ height: 4, borderRadius: 100, background: tc, width: `${progress}%`, transition: "width 0.3s ease" }}></div>
            </div>
          </div>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#64748b", minWidth: 60, textAlign: "right" }}>
            {answered}/{total} resp.
          </div>
        </div>

        <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 20px 80px" }}>
          {/* Topic badge */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            <span style={{ background: "#1a1d27", border: "1px solid #2a2d3a", borderRadius: 100, padding: "3px 12px", fontSize: 12, color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>
              {TOPIC_LABELS[q.topic] || q.topic}
            </span>
            <span style={{ background: "#1a1d27", border: "1px solid #2a2d3a", borderRadius: 100, padding: "3px 12px", fontSize: 12, color: "#64748b", fontFamily: "'DM Mono', monospace" }}>
              P.{q.id}
            </span>
          </div>

          {/* Question */}
          <div className="fade-in" key={currentQ}>
            <h2 style={{ fontSize: "clamp(17px, 3vw, 22px)", fontWeight: 600, margin: "0 0 28px", lineHeight: 1.4, color: "#f1f5f9" }}>
              {q.q}
            </h2>

            {/* Options */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {q.opts.map((opt, i) => {
                let bg = "#1a1d27", border = "1px solid #2a2d3a", color = "#cbd5e1";
                if (selected === i && !confirmed) { bg = "#1e2a3a"; border = `1px solid ${tc}`; color = "#f1f5f9"; }
                if (confirmed && i === q.a) { bg = "#0f2818"; border = "1px solid #22c55e"; color = "#86efac"; }
                if (confirmed && selected === i && i !== q.a) { bg = "#2a1218"; border = "1px solid #ef4444"; color = "#fca5a5"; }
                return (
                  <button key={i} className="opt-btn" onClick={() => handleSelect(i)} disabled={confirmed}
                    style={{ background: bg, border, borderRadius: 12, padding: "14px 18px", color, fontSize: 15, lineHeight: 1.4, display: "flex", alignItems: "flex-start", gap: 12, transition: "all 0.15s" }}>
                    <span style={{ minWidth: 26, height: 26, borderRadius: "50%", background: confirmed && i === q.a ? "#22c55e22" : confirmed && selected === i && i !== q.a ? "#ef444422" : selected === i ? `${tc}22` : "#0f1117", border: `1px solid ${confirmed && i === q.a ? "#22c55e" : confirmed && selected === i && i !== q.a ? "#ef4444" : selected === i ? tc : "#2a2d3a"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontFamily: "'DM Mono', monospace", fontWeight: 500, color: confirmed && i === q.a ? "#22c55e" : confirmed && selected === i && i !== q.a ? "#ef4444" : selected === i ? tc : "#475569", flexShrink: 0 }}>
                      {confirmed && i === q.a ? "✓" : confirmed && selected === i && i !== q.a ? "✗" : String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {confirmed && (
              <div className="fade-in" style={{ background: isCorrect ? "#0d1f12" : "#1f0d10", border: `1px solid ${isCorrect ? "#22c55e44" : "#ef444444"}`, borderRadius: 12, padding: "16px 18px", marginBottom: 24 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: isCorrect ? "#4ade80" : "#f87171", marginBottom: 8 }}>
                  {isCorrect ? "✓ Correcto" : "✗ Incorrecto"}
                </div>
                <p style={{ margin: 0, fontSize: 14, color: "#94a3b8", lineHeight: 1.6 }}>{q.exp}</p>
              </div>
            )}

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 10, justifyContent: "space-between", alignItems: "center" }}>
              <button onClick={handlePrev} disabled={currentQ === 0}
                style={{ background: "#1a1d27", border: "1px solid #2a2d3a", color: currentQ === 0 ? "#334155" : "#94a3b8", borderRadius: 10, padding: "10px 20px", cursor: currentQ === 0 ? "not-allowed" : "pointer", fontSize: 14 }}>
                ← Anterior
              </button>
              <div style={{ display: "flex", gap: 10 }}>
                {!confirmed ? (
                  <button onClick={handleConfirm} disabled={selected === null}
                    style={{ background: selected === null ? "#1a1d27" : tc, border: `1px solid ${selected === null ? "#2a2d3a" : tc}`, color: selected === null ? "#475569" : "#fff", borderRadius: 10, padding: "10px 24px", cursor: selected === null ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 600, transition: "all 0.15s" }}>
                    Confirmar
                  </button>
                ) : (
                  <button onClick={handleNext}
                    style={{ background: tc, border: "none", color: "#fff", borderRadius: 10, padding: "10px 24px", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>
                    {currentQ < total - 1 ? "Siguiente →" : "Ver resultados →"}
                  </button>
                )}
              </div>
            </div>

            {/* Mini nav dots */}
            <div style={{ marginTop: 32, display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "center" }}>
              {selectedTest.questions.map((_, i) => {
                let bg = "#1e2130";
                if (answers[i] !== undefined) bg = answers[i] === selectedTest.questions[i].a ? "#22c55e55" : "#ef444455";
                if (i === currentQ) bg = tc;
                return <div key={i} onClick={() => { setCurrentQ(i); setSelected(answers[i] !== undefined ? answers[i] : null); setConfirmed(answers[i] !== undefined); }}
                  style={{ width: 10, height: 10, borderRadius: "50%", background: bg, cursor: "pointer", transition: "all 0.2s", border: i === currentQ ? `2px solid ${tc}` : "2px solid transparent" }}></div>;
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RESULTS ---
  if (screen === "results" && selectedTest) {
    const score = getScore();
    const pct = getPct();
    const total = selectedTest.questions.length;
    const grade = pct >= 90 ? { label: "Sobresaliente", color: "#22c55e" } : pct >= 75 ? { label: "Notable", color: "#3b82f6" } : pct >= 60 ? { label: "Bien", color: "#f59e0b" } : pct >= 50 ? { label: "Suficiente", color: "#f97316" } : { label: "Insuficiente", color: "#ef4444" };

    return (
      <div style={{ minHeight: "100vh", background: "#0f1117", color: "#e2e8f0", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
          * { box-sizing: border-box; }
          .fade-in { animation: fadeIn 0.3s ease; }
          @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
          ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: #1a1d27; } ::-webkit-scrollbar-thumb { background: #2d3148; border-radius: 3px; }
          .q-row:hover { background: #1e2130 !important; }
        `}</style>

        <div style={{ maxWidth: 740, margin: "0 auto", padding: "40px 20px 80px" }}>
          {/* Score header */}
          <div className="fade-in" style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-0.03em", color: grade.color, lineHeight: 1 }}>{pct}%</div>
            <div style={{ fontSize: 22, fontWeight: 600, marginTop: 8, color: grade.color }}>{grade.label}</div>
            <div style={{ fontSize: 15, color: "#64748b", marginTop: 6 }}>{score} de {total} respuestas correctas</div>

            {/* Progress bar */}
            <div style={{ background: "#1e2130", borderRadius: 100, height: 8, maxWidth: 320, margin: "20px auto 0" }}>
              <div style={{ height: 8, borderRadius: 100, background: grade.color, width: `${pct}%`, transition: "width 0.8s ease" }}></div>
            </div>
          </div>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 32 }}>
            {[
              { label: "Correctas", value: score, color: "#22c55e", bg: "#0f2818" },
              { label: "Incorrectas", value: total - score, color: "#ef4444", bg: "#1f0d10" },
              { label: "Total", value: total, color: "#94a3b8", bg: "#1a1d27" },
            ].map(s => (
              <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.color}22`, borderRadius: 12, padding: "16px", textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: "'DM Mono', monospace" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 10, marginBottom: 36, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => startTest(selectedTest)} style={{ background: tc, border: "none", color: "#fff", borderRadius: 10, padding: "12px 28px", cursor: "pointer", fontSize: 15, fontWeight: 600 }}>
              Repetir test
            </button>
            <button onClick={() => setScreen("home")} style={{ background: "#1a1d27", border: "1px solid #2a2d3a", color: "#94a3b8", borderRadius: 10, padding: "12px 28px", cursor: "pointer", fontSize: 15 }}>
              Otros tests
            </button>
            <button onClick={() => setShowAll(p => !p)} style={{ background: "#1a1d27", border: "1px solid #2a2d3a", color: "#94a3b8", borderRadius: 10, padding: "12px 28px", cursor: "pointer", fontSize: 15 }}>
              {showAll ? "Ocultar detalle" : "Ver detalle"}
            </button>
          </div>

          {/* Detailed review */}
          {showAll && (
            <div className="fade-in">
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#64748b", marginBottom: 16, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em", textTransform: "uppercase" }}>Revisión completa</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {selectedTest.questions.map((q, i) => {
                  const userAns = answers[i];
                  const correct = userAns === q.a;
                  return (
                    <div key={i} className="q-row" style={{ background: "#141620", border: `1px solid ${correct ? "#22c55e22" : "#ef444422"}`, borderLeft: `3px solid ${correct ? "#22c55e" : "#ef4444"}`, borderRadius: 10, padding: "14px 16px", transition: "background 0.15s" }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#475569", minWidth: 28 }}>P{q.id}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, color: "#cbd5e1", marginBottom: 8, lineHeight: 1.4 }}>{q.q}</div>
                          {userAns !== undefined && userAns !== q.a && (
                            <div style={{ fontSize: 12, color: "#f87171", marginBottom: 4 }}>✗ Tu resp: {q.opts[userAns]}</div>
                          )}
                          <div style={{ fontSize: 12, color: "#4ade80", marginBottom: 8 }}>✓ Correcta: {q.opts[q.a]}</div>
                          <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>{q.exp}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
