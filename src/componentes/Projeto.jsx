import { useEffect, useState, useRef } from 'react'
import lemoncoinimg from '../assets/lemoncoin.png'
import styles from './Projeto.module.css'

const projetos = [
    {
        nome: 'LemonCoin',
        descricao: 'Um aplicativo de gestão financeira pessoal.',
        tecnologias: ['React', 'Firebase'],
        codigo: 'https://github.com/IntiGenovez/LemonCoin',
        link: 'https://lemoncoin-65483.web.app',
        imagem: lemoncoinimg
    },
]

function Projeto ({ projeto, previsualizar, mostrarCirculo }) {
    return (
        <tr key={ projeto.nome } className={ styles.linhaProjeto }>
            <td><p><a 
                href={ projeto.link } target='_blank'
                onMouseEnter={ () => mostrarCirculo(true) }
                onMouseLeave={ () => mostrarCirculo(false) }
            >{ projeto.nome }</a></p></td>
            <td><p>{ projeto.descricao }</p></td>
            <td><p><a href={ projeto.codigo } target='_blank'>GitHub</a></p></td>
            <td><p>
                { projeto.tecnologias.map(t => {
                    if (t !== projeto.tecnologias[projeto.tecnologias.length - 1])
                        t = t + ', '
                    return t
                }) }
            </p></td>
            <td className={ styles.itemImagem }><p><a  onClick={ () => previsualizar(projeto) }>Pré-visualizar</a></p></td>
        </tr>
    )
}

export default function Projetos() {
    const [ projetoSelecionado, setProjetoSelecionado ] = useState(null)
    const circuloRef = useRef(null)
    const [ mostrarCirculo, setMostrarCirculo ] = useState(false)

    useEffect(() => {
        const mouse = { x: 0, y: 0 }
        const circle = { x: 0, y: 0 }
        const circuloElement = circuloRef.current

        if(!circuloElement) return
        const speed = 0.15

        const handleMouseMove = e => {
            mouse.x = e.clientX
            mouse.y = e.clientY
        }

        window.addEventListener('mousemove', handleMouseMove)

        let animationId
        const tick = () => {
            circle.x += (mouse.x - circle.x) * speed
            circle.y += (mouse.y - circle.y) * speed

            circuloElement.style.transform = `translate(${circle.x}px, ${circle.y}px)`
            animationId = window.requestAnimationFrame(tick)
        }
        tick()

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            if (animationId) window.cancelAnimationFrame(animationId)
        }
    }, [])

    return (
        <>
            <table className={ styles.tabelaProjetos } >
                <caption>Projetos</caption>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Código Fonte</th>
                        <th>Tecnologias</th>
                        <th className={ styles.itemImagem }>Aparência</th>
                    </tr>
                </thead>
                <tbody>{ projetos.map(p => 
                    <Projeto projeto={ p } previsualizar={ setProjetoSelecionado } mostrarCirculo={ setMostrarCirculo } />) }
                </tbody>
            </table>
            <div className={ styles.popup } style={ !projetoSelecionado ? { display: 'none' } : null}>
                <div>
                    <div className={ styles.titulo }>
                        <h2>{ projetoSelecionado?.nome }</h2>
                        <button onClick={ () => setProjetoSelecionado(null) }><i className='bx  bx-x'></i> </button>
                    </div>
                    <img src={ projetoSelecionado?.imagem } />
                </div>
            </div>
            <div 
                ref={ circuloRef }
                style={ mostrarCirculo ? { opacity: 100 } : { opacity: 0 }}
                className={ styles.circulo }>
            Visitar</div>
        </>
    )
}