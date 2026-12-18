import Me from '../assets/me.webp'

const Hero2 = () => {
    return (
        <div className='h-[calc(100dvh-80px)] md:h-[calc(100vh-80px)] w-full flex flex-col md:flex-row justify-center items-center px-5 md:px-24 pt-10 md:pt-20'>
            <div className='w-full md:w-1/2 h-full pt-0 md:pt-14 pb-10 md:pb-20 flex flex-col gap-5 md:gap-10 justify-between'>
                <h1 className='font-wilkysta text-6xl md:text-[160px] leading-[90%] md:text-end md:translate-x-20'>Hello, I'm Oendrila.</h1>
                <p className='w-full md:max-w-[470px] text-base md:text-2xl'> <span className='text-[#75979B]'>I'm a frontend developer and designer. </span>I love to create beautiful and functional user interfaces.</p>
            </div>
            <div className='w-full md:w-1/2 bg-gradient-to-b from-[#C8D7D9] to-[#5A7B80] h-full rounded-t-xl pt-2 md:pt-10 px-10'>
                <img src={Me} alt="Me" className='h-full w-full object-contain' />
            </div>
        </div>
    )
}

export default Hero2
