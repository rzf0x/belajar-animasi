import './index.css'
import TextCursor from './components/TextCursor'
import RotatingText from './components/RotatingText'
// import TextCursor from './components/TextCursor'
import TrueFocus from './components/TrueFocus'
import Particles from './components/Particles'

function App() {


  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }} >
      <Particles
        particleColors={['#ffffff', '#ffffff']}
        particleCount={500}
        particleSpread={10}
        speed={0.5}
        particleBaseSize={100}
        moveParticlesOnHover={true}
        alphaParticles={false}
        disableRotation={false}
        className='bg-slate-900'
      >
        <TextCursor
          text="✨"
          delay={0.01}
          spacing={80}
          followMouseDirection={true}
          randomFloat={true}
          exitDuration={0.3}
          removalInterval={20}
          maxPoints={10}
        >
          <div className="flex flex-col items-center justify-center h-screen">
            <TrueFocus
              sentence="Hello Kelas TRPL-C!"
              manualMode={false}
              blurAmount={5}
              borderColor="red"
              animationDuration={2}
              pauseBetweenAnimations={1}
            />
            <RotatingText
              texts={[
                'Abdullah Ismail',
                'Adnan Rifai',
                'Aiman Almunawar',
                'Bagas Arya Putra',
                'Fajar Pranayoga',
                'Hudzaifah',
                'Ivan Eins Lindu Respati',
                'Muhammad Alwan Darman',
                'Muhammad Daffa Najib Fikri',
                'Muhammad Habiburrahman Al Arif',
                'Muhammad Hanifullah Al Islam',
                'Muhammad Haris Jamil',
                'Muhammad Nasywan Athalla',
                'Rafif Nur Ahmad',
                'Ryuta Silmi Muhamad',
                'Salman Al Sundawi',
                'Shiddiqul Arifi Nur Salim',
                'Thirmidzi Ayatullah Muftie',
                'Zaky'
              ]}
              mainClassName="px-2 sm:px-2 md:px-3 bg-slate-500 text-white text-2xl mt-8 overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
              staggerFrom={"last"}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-120%" }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={2000}
            />
          </div>
        </TextCursor>
      </Particles>
    </div >
  )
}

export default App
