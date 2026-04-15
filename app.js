let isim,recete,kategori,saat,list,li,silButonu;
let kuyruk=[];
let sayac = 1;
let i = 0;
let kayit;

function hataKontrol()
{
    try
    {
        isim=document.getElementById("isim").value;
        recete=document.getElementById("recete").value;
        kategori=document.getElementById("kategori").value;
        saat=document.getElementById("saat").value;
        if(isim.trim().length===0||recete.trim().length===0||kategori.trim().length===0||saat.trim().length===0)
        {
            throw "Lütfen Bilgileri Doldurun.";
        }
        let saatKontrol = saat.split(":");
        if(saatKontrol.length!==2||saatKontrol[0].trim()===""||saatKontrol[1].trim()==="")
        {
            throw "Saat formatını HH:MM olarak yazın."
        }
        let s= saatKontrol[0];
        let d= saatKontrol[1];
        if(isNaN(s)||isNaN(d))
        {
            throw "Lütfen saati sayı olarak girin."
        }
        if(s>23||s<0)
        {
            throw "Girdiğiniz saat değeri 23 ile 0 arasında olmalıdır."
        }
        if(d>59||d<0)
        {
            throw "Girdiğiniz dakika değeri 59 ile 0 arasında olmalıdır."
        }
        for(i=0;i<kuyruk.length;i++)
        {
            if(kuyruk[i].saat===saat && kuyruk[i].kategori===kategori)
            {
                throw "Aynı saaat ve kategoride iki kişi bulunamaz."
            }
        }
        kayit =
        {
            id: sayac++,
            isim:isim,
            recete:recete,
            kategori:kategori,
            saat:saat,
        };
        kuyruk.push(kayit);
        render();
        document.getElementById("msg").innerText="başarılı";
        document.getElementById("msg").style.color="green"
    }

    catch(hatamesaji)
    {
        document.getElementById("msg").innerText=hatamesaji;
        document.getElementById("msg").style.color="red";
    }
    
} 

function render()
{
    list= document.getElementById("list");
    list.innerHTML="";
    if(kuyruk.length===0)
    {
        list.innerText="Henüz Sıra Yok."
        return;
    }
    for(i=0;i<kuyruk.length;i++)
    {
        let guncelEleman=kuyruk[i];
        li=document.createElement("li");
        li.innerText=`#${guncelEleman.id}|${guncelEleman.saat}|${guncelEleman.kategori}|${guncelEleman.recete}|${guncelEleman.isim}`;
        silButonu=document.createElement("button");
        silButonu.innerText="Sil";
        silButonu.onclick=function()
        {
            sil(guncelEleman.id);
        };
        li.appendChild(silButonu);
        list.appendChild(li);
    }
}

function sil(silinenId)
{
    kuyruk=kuyruk.filter(item=>item.id !== silinenId);
    render();
}
document.querySelector("button[type='reset']").onclick=function()
{
    kuyruk=[];
    sayac=1;
    render();
    document.getElementById("msg").innerText="Tüm Sıra Temizlendi."
    document.getElementById("msg").style.color="blue";
};