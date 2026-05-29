import './App.css'
import SimpleButton from './components/simpleButton'
function App() {


  return (
      <div>
          {/* Przycisk zielony */}
          <SimpleButton label="Zaakceptuj"
                        color="green"
                        onClick={() => alert("Zaakceptowano operację!")} />

          {/* Przycisk czerwony */}
          <SimpleButton label="Odrzuć"
                        color="red"
                        onClick={() => alert("Odrzucono operację!")} />
      </div>
  )
}

export default App
