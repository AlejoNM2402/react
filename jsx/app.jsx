import './assets/app.css'

function App() {
    const items = ['React', 'JavaScript', 'Vite'];

    return (
        <div>
            <h1>Hola mundo</h1>
            <ul>
            {
            items.map((item, index) => (
                <li key={index}> {item} </li>
            ))   
            }

            </ul>
        </div>
    );
}
