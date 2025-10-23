import React from "react";
import "./FunctionComponent1.css";

const Dynamic_cards = () => {
  const Myimage =
    "https://t3.ftcdn.net/jpg/06/89/83/06/240_F_689830638_3AzLSqqTgwx4ZUDsRWHcF1VEt3CTltOe.jpg";

  const Myimage2 =
    "https://t4.ftcdn.net/jpg/10/00/61/37/240_F_1000613770_HmW5a47OJwwFDTJ1EVJI8EkjCsSPtZwo.jpg";

  const Myimage3 = 
    "https://t3.ftcdn.net/jpg/15/08/56/96/240_F_1508569692_VPFdyyPp3WN46x8aCjNXCUbmfBsLBies.jpg";

    var Mycards = [
    {
      "image": Myimage,
      "Name": "Teddy",
      "Color": "Brown"
    },
    {
      "image": Myimage2,
      "Name": "Unicorn",
      "Color": "pink"
    },
    {
        "image" : Myimage3,
        "Name" : "girl",
        "Color" : "yellow"
    },
  ];

  return (
    
    <div className="parent">
      {
        Mycards.map((ele, index) => (
            <div className="card" key={index}>
              <div className="image">
                <img src={ele.image} alt={ele.Name} />
              </div>
              <div className="info">
                <div className="Name">Name : {ele.Name}</div>
                <div className="color">Color : {ele.Color}</div>
              </div>
            </div>
          ))}
    </div>
  );
};

export default Dynamic_cards;