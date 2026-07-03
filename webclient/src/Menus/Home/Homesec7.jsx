import bannerimg from '../../assets/h7.jpg'

export default function Homesec7() {
  return (
    <>
    <section className='position-relative d-flex align-items-center justify-content-center text-center text-white' style={{
        backgroundImage: `url(${bannerimg})`,
        backgroundSize:'cover',
        backgroundPosition:'center',
        minHeight: '500px',
    
    }}>

        <div className='position-absolute top-0 start-0 w-100 h-100'
            style={{background:'rgba(0,0,0,0.45)'}}>
        </div>

        <div className='container position-relative'>

            <div className='row justify-content-center'>
                <div className='col-lg-8'>
                    <h1 className='display-2 fw-light mb-4'>
                        Like What We Offer?
                    </h1>

                    <p className='lead mb-5'>
                        Start with this demo now or check the others in the full version of Gowthaman Tech.
                    </p>

                    <button className='btn btn-success btn-lg px-5 py-3'>VIEW NOW</button>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
