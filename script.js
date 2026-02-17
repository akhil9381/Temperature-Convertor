function convert(value,is,os){
    if(is===os)
        return value+'°'+os
    value=parseFloat(value)
    if(is==='C'){
        return convertCelcius(value,os)
    }
    else if(is==='F'){
        return convertFarenheit(value,os)
    }
    else if(is==='K'){
        return convertKelvin(value,os)
    }
    else
        return 'Invalid Scale'
}
function convertCelcius(value,os){
    if(os==='F')
        return value*(9/5)+32+'°'+os
    else
        return value+273.15+os
}
function convertFarenheit(value,os){
    if(os==='C')
        return (value-32)*(5/9)+'°'+os
    else
        return (value-32)*(5/9)+273.15+os
}
function convertKelvin(value,os){
    if(os==='C')
        return value-273.15+'°'+os
    else
        return (value-273.15)*(9/5)+32+'°'+os
}
document.getElementById('submit').addEventListener('click',()=>{
    let x = document.getElementById('temp').value
    let is = document.getElementById('iscales').value
    let os = document.getElementById('oscales').value
    let res = document.getElementById('res')
    
    // Input validation
    if(!x || x.trim() === ''){
        res.innerHTML = '<span style="color: red;">Please enter a temperature value</span>'
        document.getElementById('dup').style.display = 'none'
        return
    }
    
    let numValue = parseFloat(x)
    if(isNaN(numValue)){
        res.innerHTML = '<span style="color: red;">Please enter a valid number</span>'
        document.getElementById('dup').style.display = 'none'
        return
    }
    
    document.getElementById('dup').style.display = 'block'
    let d = convert(x, is.toUpperCase(), os.toUpperCase())
    res.innerHTML = d
})