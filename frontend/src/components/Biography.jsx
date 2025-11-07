import React from 'react'

const Biography = ({imageUrl}) => {
  return (
    <div className="biography">
      <div className="banner">
        <img src={imageUrl} alt="aboutImg" style={{width:"400px",height:"400px"}} />
      </div>

      <div className="banner">
        <p>Biography</p>
        <h3>Who We Are</h3>
        <p>
  At <strong>ZeeCare Medical Institute</strong>, we are dedicated to
  providing advanced medical care with compassion and excellence. Our hospital
  is equipped with modern infrastructure and a
  team of highly qualified doctors, nurses, and support staff who are committed
  to ensuring the best patient outcomes.
</p>

          
          <p>
   We believe in “Healing with Innovation” — combining medical
  expertise with digital solutions to improve the patient experience and
  enhance hospital efficiency.
</p>
<p>
  <strong>Together, we are building the future of smart healthcare.</strong>
</p>
      </div>



    </div>
  )
}

export default Biography