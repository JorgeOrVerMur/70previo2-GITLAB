
function cargaPreguntas()
{
	let url="https://madarme.gitlab.io/persistencia_parcial/preguntas.json";
	let m="";
	fetch(url).then(response=>response.json()).then(response=>{

		for(var i = 0; i < response.length; i++){
			m+="<br>"+response[i].PREGUNTA;
		}

		document.getElementById("universidades").innerHTML=m;

	});
}










	function leerURL()
	{

	let url=new URLSearchParams(location.search);
		//Obtiene el value:
		let numero=Number(url.get('numero'));
		let nombre=url.get('nombre');

		let resultado=document.getElementById("resultado");
		resultado.innerHTML=crearInput(numero)+inputHidden(nombre);
	}

	function inputHidden(nombre)
	{

		return "<br> <input type='hidden' name='nombre' value='"+nombre+"' />"; 
	}


	function crearInput(n)
	{

		let in2="\t <br> <input type='number' name='numeros' placeholder='Digite dato @@'/>";
		let inputs="";
		for (var i = 0; i <n; i++) {
			inputs+=in2.replace("@@",i);
		}

		return inputs;

	}

	function leer()
	{
		//let numero1=document.getElementsByName("numero1");
		let numero1=document.getElementById("numero1");
		let numero2=document.getElementById("numero2");
		let mensaje=document.getElementById("mensaje");


		let msg="Los datos leídos fueron:"+nombre.value+","+cantidad.value;
		msg+=leerCamposCheck(check,nombre,cantidad);
		//msg+="El color seleccionado fue:"+leerCamposRadio(radio);
		
		nombre.value="";
		cantidad.value="";
		mensaje.innerHTML=msg;

	}



	function leerCamposRadio(radio)
	{
		for(let i=0;i<radio.length;i++)
		{
			if(radio[i].checked)
			{
/*
				if(radio[i].value==1)
					return "red";
				else
					return "yellow";
*/
			}

		}

		return "";
	}

	function leerCamposCheck(check,nombre,cantidad)
	{
		let msg="<p>";
		let n1=String(nombre.value);
		let n2=Number(cantidad.value);
		for(let i=0;i<check.length;i++)
		{
			if(check[i].checked)
			{

				if(check[i].value==1)
				{
					
				}

			}
			return msg+"</p>";	
		}
	}

