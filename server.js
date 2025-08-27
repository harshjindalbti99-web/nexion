var express=require("express");
var fileuploader=require("express-fileupload");
var cloudinary=require("cloudinary").v2;
var mysql2=require("mysql2");


var app=express();//app() returns an Object:app
app.use(fileuploader());//for receiving files from client and save on server files
app.use(express.urlencoded(true));
app.use(express.static("public"))
let dbconfi="mysql://avnadmin:AVNS_he0n6qW8pAORX6ppkLu@mysql-3b51b4d3-harshjindalbti99-36aa.c.aivencloud.com:13133/project"
let conn= mysql2.createConnection(dbconfi);
 conn.connect(function(errKuch)
    {
        if(errKuch==null)
                console.log("AiVen Connected Successfulllyyy!!!!");
        else
                console.log(errKuch.message)
    })



 cloudinary.config({ 
            cloud_name: 'dfyxjh3ff', 
            api_key: '261964541512685', 
            api_secret: 'PfRVIo1IagO5z_ZnNFI1TQ7DOLc' // Click 'View API Keys' above to copy your API secret
        });



app.listen(2006,function(){
    console.log("Server Started at Port no: 2006")
})
app.get("/",function(req,resp){
    let path=__dirname+"/public/index.html";
     resp.sendFile(path);
});

app.get("/org-details",function(req,resp){
    let path = __dirname+"/public/org-details.html";
    resp.sendFile(path);
})

app.get("/org-dash",function(req,resp){
    let path = __dirname+"/public/Org-Dash.html";
    resp.sendFile(path);
})

app.get("/Player-dash",function(req,resp){
    let path = __dirname+"/public/Player-Dash.html";
    resp.sendFile(path);
})
app.get("/dash-Admin",function(req,resp){
    let path = __dirname+"/public/dash-Admin.html";
    resp.sendFile(path);
})
app.get("/console",function(req,resp){
    let path = __dirname+"/public/admin-users-console.html";
    resp.sendFile(path);
})


app.use(express.urlencoded(true)); //convert POST data to JSON object

app.post("/console",function(req,resp){
let path=__dirname+"/public/admin-users-console.html";
resp.sendFile(path);
})


app.post("/details",function(req,resp){
let path=__dirname+"/public/org-details.html";
resp.sendFile(path);
})
app.post("/Events",function(req,resp){
let path=__dirname+"/public/Post-Events.html";
resp.sendFile(path);
})
app.post("/manager",function(req,resp){
let path=__dirname+"/public/TounamentsManager.html";
resp.sendFile(path);
})

app.get("/doupdatepassward",function(req,resp){
let email=req.query.email;
let Oldpwd=req.query.oldpass;
let Newpwd=req.query.newpass;

console.log(email+Oldpwd+Newpwd);

conn.query("update  Signup2025 set Pwd=? where Email=? and Pwd=?",[ Newpwd,email,Oldpwd],function(errKuch,result){
  if(errKuch==null){
if(result.affectedRows==1)
{
  resp.send("passward updated successsfulllyyy....")
}
else{
  resp.send("invalid passward")
}
  }
  else
    resp.send(errKuch.message);

})

})


app.get("/signup1",function(req,resp)
{
    let email=req.query.txtEmail;
    let pass=req.query.txtPwd;
    let utype=req.query.txtUser;



 
  conn.query("insert into Signup2025 values(?,?,?,current_date(),?)",[email,pass,utype,1],function(errKuch,result) 
    {
        if(errKuch==null)
                {
                    if(result.affectedRows==1)
                        resp.send(" Signup Successfulllyyyy...");
                    else
                        resp.send("Invalid Email id");
                }
                else
                resp.send(errKuch.message);

    })
})
app.get("/login1",function(req,resp)
{
    let email=req.query.txtEmail;
    let pass=req.query.txtPwd;

    console.log(email + pass);
    
  conn.query("select * from   Signup2025  where Email=? and Pwd=?",[email,pass],function(errKuch,arraykuch) 
    {
         if(errKuch==null)
         {

             if(arraykuch[0].status==1)
                  resp.send(arraykuch[0].usertype)

             else
               resp.send("Blocked")
         }
         else
          resp.send(errKuch)
    });
})

app.post("/details", async function (req, res) {
  try {
    console.log(req.body);

    let picurl = "nopic.jpg";

    if (req.files && req.files.txtrcf) {
      let fName = req.files.txtrcf.name;
      let fullPath = path.join(__dirname, "/public/pics/", fName);
      await req.files.txtrcf.mv(fullPath);

      const uploaded = await cloudinary.uploader.upload(fullPath);
      picurl = uploaded.url;
      console.log("✅ Uploaded to Cloudinary:", picurl);
    }

    let {
      txtEmail: email,
      txtOrgn: organ,
      txtrno: reg,
      txtadd: address,
      txtcty: city,
      txtds: state,
      txtwb: sports,
      txtin: web,
      txtorg: insta,
      txtcno: orghead,
      txtoinfo: other
    } = req.body;

    conn.query(
      "INSERT INTO Search2025 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [email, organ, reg, address, city, state, sports, web, insta, orghead, "contact placeholder", picurl, other],
      function (err, result) {
        if (err) {
          console.error("❌ MySQL Insert Error:", err.message);
          return res.send("Error: " + err.message);
        }

        if (result.affectedRows === 1) {
          // ✅ Redirect to success page to prevent resubmission
          return res.redirect("/org-details-success");
        } else {
          return res.send("Failed to insert data.");
        }
      }
    );
  } catch (err) {
    console.error("❌ Server Error:", err.message);
    res.status(500).send("Server Error");
  }
});


app.get("/Tournament-page",function(req,resp){

     let email = req.query.inputEmail;
     let hname= req.query.txtName;
     let mobile = req.query.txtPhone;
     let title = req.query.txtTitle;
     let tdate = req.query.txtDate;
     let ttime = req.query.txtTime;
     let address = req.query.inputAddress;
     let city = req.query.inputCity;
     let sports = req.query.inputSports;
     let maxage = req.query.inputMage;
     let minage = req.query.inputMinage;
     let rdate = req.query.inputDate;
     let fees = req.query.inputFee;
     let prize = req.query.inputprize;

     console.log(email);
     

    conn.query("insert into tournaments values(null,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", [email,hname,mobile,title,tdate,ttime,address,city,sports,maxage,minage,rdate,fees,prize ], function (errKuch) {
        if (errKuch == null)
            resp.send("Tournament listed sucessfully!!")
        else
            resp.send(errKuch.message)
    })

});




// manage tounament part 


app.get("/do-fetch-all-users",function(req,resp)
{
    let email= req.query.emailidKuch;

       conn.query("select * from tournaments where email=?",[email],function(err,allRecords)
        {
                    resp.send(allRecords);
        })
})

//delete manage  tournament part 

app.get("/delete-one",function(req,resp)
{
    // console.log(req.query.ridno)
    let rid=req.query.ridno;

    conn.query("delete from tournaments where rid=?",[rid],function(errKuch,result)
    {
        if(errKuch==null)
                {
                    if(result.affectedRows==1)
                        resp.send(rid+" Deleted Successfulllyyyy...");
                    else
                        resp.send("Invalid rid");
                }
                else
                resp.send(errKuch);

    })
})

app.get("/all-users",function(req,resp)
{
  conn.query("select *  from tournaments",function(errKuch,result)
    {
          if(errKuch==null)
            resp.send(result);
        else
            resp.send(errKuch.message);
    })
})

