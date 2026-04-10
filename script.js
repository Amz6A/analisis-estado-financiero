document.addEventListener('DOMContentLoaded', () => {
    // Datos crudos del excel para el visor
    const rawCSV = `
Cuenta,Detalle,PRINCIPAL,EXPRESS,TU HOGAR,GRAL VENTAS,Sub Detalle,ADMON,,CONSOLIDADO
Ventas,,,,,,,,,
,*Principal,1760876671,,,1760876671,Créditos,569942895,,2330819566
,*Express,,1306968855,,1306968855,Operacio.,17719467,,4185857
,*Tu Hogar,,,142477555,142477555,No Operacio.,17831082,,36718809
Alq Gondolas y Corresponsal,,10400114,0,,10400114,,,,
INGRESOS,,1771276785,1306968855,142477555,3220723195,,605493444,,3826216639
(Menos) Costo de Ventas,,1469523907,1114633492,104377558,2688534957,,,,2688534957
UTILIDAD BRUTA,,301752878,192335363,38099997,532188238,,605493444,,1137681682
Salarios Horas Extra,,114111210,73377224,11906266,199394700,,180083380,,379478080
Prestaciones Sociales,,55255193,32078390,5422039,92755622,,74667942,,167423564
Seguridad Social,,20770600,12174600,2007000,34952200,,29737600,,64689800
GASTOS PERSONAL,,190137003,117630214,19335305,327102522,,284488922,,611591444
Impuestos,,26116160,7538940,1053000,34708100,Hon-imptos,20833330,,55541430
Servicios,,72369174,20941752,3632827,96943753,,30903200,,127846953
Diversos,,7238955,2857311,1916104,12012370,,32960415,,44972785
Mantenimiento,,5553394,1831200,,7384594,,10504698,,17889292
Seguros y Legales,,10734996,5268693,938966,16942655,,8456109,,25398764
Arrendamientos,,0,0,9779700,9779700,Asam y Direc,47393716,,57173416
Depreciaciones,,8247463,4538149,0,12785612,,21849204,,34634816
Provisiones,,,,0,0,,56741104,,56741104
Financieros,,,,,,,32549807,,32549807
GASTOS GENERALES,,130260142,42976045,17320597,190556784,,262191583,,452748367
UTILIDAD OPERATIVA,,-18644267,31729104,1444095,14528932,,58812939,,73341871
`;
  
    const rows = rawCSV.trim().split('\n').map(row => row.split(','));
  
    // Parse Table
    const tableHead = document.getElementById('tableHead');
    const tableBody = document.getElementById('tableBody');
  
    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });
  
    rows.forEach((row, index) => {
      if (index === 0) {
        row.forEach(col => {
          const th = document.createElement('th');
          th.textContent = col;
          tableHead.appendChild(th);
        });
      } else {
        const tr = document.createElement('tr');
        row.forEach((col, colIndex) => {
          const td = document.createElement('td');
          const num = parseFloat(col);
          if (!isNaN(num) && col.trim() !== '' && colIndex > 1) {
             td.textContent = formatter.format(num);
          } else {
             td.textContent = col;
          }
          
          if (["INGRESOS", "UTILIDAD BRUTA", "UTILIDAD OPERATIVA", "GASTOS PERSONAL", "GASTOS GENERALES"].includes(row[0])) {
             td.style.fontWeight = '800';
             td.style.backgroundColor = 'var(--bg)';
          }
          if (row[0] === "UTILIDAD OPERATIVA" && num < 0) {
              td.style.color = '#dc2626'; // Rojo si es negativo
          } else if (row[0] === "UTILIDAD OPERATIVA") {
              td.style.color = '#16a34a'; // Verde si es positivo
          }
  
          tr.appendChild(td);
        });
        tableBody.appendChild(tr);
      }
    });
  
    // Calculate Chart Metrics
    const ingresosData = 3826216639;
    const costoData = 2688534957;
    const utBrutaData = 1137681682;
    const gastosPersonalData = 611591444;
    const gastosGeneralesData = 452748367;
    const utOperativaData = 73341871;
  
    const margenBruto = (utBrutaData / ingresosData) * 100;
    const margenOperativo = (utOperativaData / ingresosData) * 100;
  
    // Update UI Elements
    document.getElementById('val-margen-bruto').textContent = margenBruto.toFixed(2) + '%';
    document.getElementById('bar-margen-bruto').style.width = margenBruto + '%';
  
    document.getElementById('val-margen-operativo').textContent = margenOperativo.toFixed(2) + '%';
    document.getElementById('bar-margen-operativo').style.width = margenOperativo + '%';
  
    // Render Chart
    const ctx = document.getElementById('rentabilidadChart').getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Ingresos', 'Costos Ventas', 'Utilidad Bruta', 'Gastos (Per+Gral)', 'Utilidad Operativa'],
        datasets: [{
          label: 'Total Consolidado (COP)',
          data: [ingresosData, costoData, utBrutaData, gastosPersonalData + gastosGeneralesData, utOperativaData],
          backgroundColor: [
            '#86efac', 
            '#cbd5e1', 
            '#4ade80', 
            '#fca5a5', 
            '#16a34a'  
          ],
          borderWidth: 0,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  });
