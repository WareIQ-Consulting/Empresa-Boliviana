// ======================================
// DASHBOARD SUCURSALES - WAREIQ
// ======================================

const contenido = document.querySelector("#contenidoDashboard");

const menuItems = document.querySelectorAll(".menu-item");

// ================================
// DASHBOARD EJECUTIVO
// ================================

function dashboardEjecutivo(){

    contenido.innerHTML = `

        <h1>📊 Dashboard Ejecutivo</h1>

        <p>

            Resumen general de todas las Agencias a la fecha del mes en curso.  HORAS DE ACTUALIZACION - 10 AM - 12PM - 14PM

        </p>

        <div class="kpi-grid">

            <div class="kpi-card">

                <h2>2.100.000,00</h2>

                <span>Valor de agencias Bs</span>

            </div>

            <div class="kpi-card">

                <h2>13.410,00</h2>

                <span>Pendientes a regularizar Bs</span>

            </div>

            <div class="kpi-card">

                <h2>56.440,00</h2>

                <span>Faltantes Bs</span>

            </div>

            <div class="kpi-card">

                <h2>754.660,00</h2>

                <span>Recaudacion Bs</span>

            </div>

        </div>

        <div class="powerbi-container">

    <iframe
        title="Devoluciones"
        src="https://app.powerbi.com/view?r=eyJrIjoiYWZjOTZiZGEtYTlhZi00ODBlLWJmMGYtY2YzMzJmZGNjYmUwIiwidCI6Ijg4M2QyNDk1LTQ3OGEtNGZhZC04ZDllLTJhZTIzMDIzYzVmMSIsImMiOjR9"
        allowfullscreen>
    </iframe>

</div>
    `;

}

// ================================
// SUCURSALES
// ================================

function cargarSucursal(nombre){

    contenido.innerHTML = `

        <h1>${nombre}</h1>

        <p>

            Dashboard específico de esta sucursal.

        </p>

        <div class="powerbi-container">

            <div style="display:flex;
                        justify-content:center;
                        align-items:center;
                        height:100%;
                        font-size:28px;">

                🏢 Aquí irá el Power BI de ${nombre}

            </div>

        </div>

    `;

}

// ================================
// REPORTES
// ================================

function cargarReportes(){

    contenido.innerHTML = `

        <h1>📄 Reportes</h1>

        <p>

            Biblioteca de reportes.

        </p>

        <div class="powerbi-container">

            <div style="display:flex;
                        justify-content:center;
                        align-items:center;
                        height:100%;
                        font-size:28px;">

                📁 Próximamente

            </div>

        </div>

    `;

}

// ================================
// EVENTOS
// ================================

menuItems.forEach(item=>{

    item.addEventListener("click",()=>{

        menuItems.forEach(i=>i.classList.remove("active"));

        item.classList.add("active");

        switch(item.dataset.section){

            case "ejecutivo":
                dashboardEjecutivo();
                break;

            case "sucursal1":
                cargarSucursal("Sucursal 1");
                break;

            case "sucursal2":
                cargarSucursal("Sucursal 2");
                break;

            case "sucursal3":
                cargarSucursal("Sucursal 3");
                break;

            case "sucursal4":
                cargarSucursal("Sucursal 4");
                break;

            case "reportes":
                cargarReportes();
                break;

        }

    });

});

dashboardEjecutivo();
