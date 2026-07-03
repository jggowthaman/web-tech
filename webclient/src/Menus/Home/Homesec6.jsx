import img1 from '../../assets/h3.jpg';
import img2 from '../../assets/h5.jpg';
import img3 from '../../assets/h5.jpg';
import img4 from '../../assets/h6.jpg';

export default function Homesec6() {
  return (
   <>
   <div className='containeer py-5 px-5 mb-5'>
    <div className='row aligned-items-center'>
        <div className='col-lg-6 mt-5'>
            <h1 className='display-4 mb-4'>Control Your Website</h1>

            <p className='fs-5 text-secondary lh-lh'>Gowthaman Tech gives you an ultimate set of tools that allow you to take full control of your site with responsive & retina-ready design, child themes included with the full version, social integration, SEO optimization and other powerful features.</p>
            </div>

            <div className='col-lg-6'>
                <div className='row g-3'>
                    <div className='col-6'>
                        <img src={img1} alt="img" className='img-fluid rounded' />
                        </div>

                        <div className='col-6'>
                            <img src={img2} alt="img" className='img-fluid rounded'/>
                        </div>

                        <div className='col-6'>
                            <img src={img3} alt="img" className='img-fluid rounded' />
                        </div>

                        <div className='col-6'>
                            <img src={img4} alt="img" className='img-fluid rounded' />
                        </div>
                        </div>
            </div>
            </div>
   </div>
   </>
  )
}
