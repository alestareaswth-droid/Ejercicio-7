const txtNombre = document.getElementById('Nombre');
const cboProducto = document.getElementById('Producto');
const txtCantidad = document.getElementById('Cantidad');
const txtPrecioU = document.getElementById('PrecioU');
const btnRegistrar = document.getElementById('Registrar');
const Pedidos = document.getElementById('Pedidos');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let CPizza = 0;
let CSopa = 0;
let CLasaña = 0;
let CBaleadas = 0;
let totalRecaudado = 0;
let masSolicitado = '';
let mayorCompra = 0;
let nombreMayorCompra = '';

let Descuento = 0;
let Costo = 0;

btnRegistrar.addEventListener('click', RegistrarPedido);

function RegistrarPedido() {
    const Nombre = txtNombre.value.trim();
    const Producto = cboProducto.value; 
    const Cantidad = parseFloat(txtCantidad.value);
    const PrecioU = parseFloat(txtPrecioU.value);

    if(Nombre === '' || Producto === '' || isNaN(Cantidad) || isNaN(PrecioU)) {
        mensaje.textContent = '⚠️ Por favor, complete todos los campos.';
        return;
    }

    if(Cantidad <= 0 || PrecioU <= 0) {
        mensaje.textContent = '⚠️ Valores deben ser mayores a 0';
        return;
    }

    mensaje.textContent = '';

    if(Producto === 'Pizza') CPizza++;
    else if(Producto === 'Sopa') CSopa++;
    else if(Producto === 'Lasaña') CLasaña++;
    else if(Producto === 'Baleadas') CBaleadas++;
    
    let SubTotal = PrecioU * Cantidad;
    let Descuento = (SubTotal > 400) ? (SubTotal * 0.10) : 0;
    let Impuesto = SubTotal * 0.15;
    let Total = SubTotal + Impuesto - Descuento;

    contador++;
    totalRecaudado += Total;
    if (Total > mayorCompra) {
        mayorCompra = Total;
        nombreMayorCompra = Nombre;
    }

    if (CPizza > CSopa && CPizza > CLasaña && CPizza > CBaleadas) {
        masSolicitado = 'Pizza';
    } else if (CSopa > CPizza && CSopa > CLasaña && CSopa > CBaleadas) {
        masSolicitado = 'Sopa';
    } else if (CLasaña > CPizza && CLasaña > CSopa && CLasaña > CBaleadas) {
        masSolicitado = 'Lasaña';
    } else if (CBaleadas > CPizza && CBaleadas > CSopa && CBaleadas > CLasaña) {
        masSolicitado = 'Baleadas';
    }

    document.getElementById('totalVendidos').textContent = totalRecaudado.toFixed(2);
    document.getElementById('masSolicitado').textContent = masSolicitado;
    document.getElementById('mayorCompra').textContent = `${nombreMayorCompra} ($${mayorCompra.toFixed(2)})`;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${contador}</td>
        <td>${Nombre}</td>
        <td>${Producto}</td>
        <td>${Cantidad}</td>
        <td>$${PrecioU.toFixed(2)}</td>
        <td>$${SubTotal.toFixed(2)}</td>
        <td>$${Descuento.toFixed(2)}</td>
        <td>$${Total.toFixed(2)}</td>
    `;
    Pedidos.appendChild(fila);
    LimpiarCampos();
}

function LimpiarCampos() {
    txtNombre.value = '';
    cboProducto.value = '';
    txtCantidad.value = '';
    txtPrecioU.value = '';
    txtNombre.focus();
}