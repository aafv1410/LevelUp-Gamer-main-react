

export const Contact = () => {
  const blogsData = [
    { id: 1, title: "Lanzamiento de la nueva Xbox Series Z", summary: "Microsoft sorprende con una nueva consola que promete revolucionar el gaming.", image: "img/xboxz.jpg", modalId: "modalNoticia1", content: "La nueva Xbox Series Z trae un procesador más potente, soporte para 8K, compatibilidad total con juegos retro y un diseño modular que permitirá expandir su hardware de manera sencilla. Microsoft asegura que será la consola más versátil y potente de la historia." },
    { id: 2, title: "The Last of Us 3 anunciado oficialmente", summary: "Naughty Dog confirma la secuela más esperada en el mundo gamer.", image: "img/lou3.jpg", modalId: "modalNoticia2", content: "Naughty Dog ha confirmado que The Last of Us 3 está en desarrollo, prometiendo una narrativa aún más inmersiva y un multijugador cooperativo expandido. La historia continuará los eventos de la segunda entrega, explorando nuevas ciudades y personajes." },
    { id: 3, title: "eSports: Chile en la final mundial", summary: "Un equipo chileno llega a la final de un torneo internacional de League of Legends.", image: "img/lolchile.jpg", modalId: "modalNoticia3", content: "El equipo chileno 'Condor Gaming' sorprendió en el mundial de League of Legends, alcanzando la final contra Corea del Sur. Los jugadores destacaron por su trabajo en equipo y estrategias innovadoras." },
];

const guidesData = [
    { id: 4, title: "Cómo optimizar tu PC para juegos", summary: "Tips para mejorar el rendimiento de tu computador gamer y evitar el lag.", image: "img/optimizar.jpg", modalId: "modalGuia1", content: "Recomendamos mantener tus drivers de video actualizados, optimizar la ventilación del gabinete, desactivar programas en segundo plano y utilizar un SSD para mejorar los tiempos de carga." },
    { id: 5, title: "Los mejores juegos cooperativos 2025", summary: "Descubre títulos ideales para jugar con amigos este año.", image: "img/cooperativo.jpg", modalId: "modalGuia2", content: "Algunos de los mejores juegos cooperativos de este año son: It Takes Three, Monster Hunter Legacy y Overcooked 3. Todos ofrecen diversión garantizada en equipo." },
    { id: 6, title: "Guía para elegir tu silla gamer", summary: "Qué aspectos considerar para comodidad y ergonomía al jugar.", image: "img/guia_silla.jpg", modalId: "modalGuia3", content: "Para elegir la mejor silla gamer debes considerar: altura ajustable, soporte lumbar, materiales transpirables y reposabrazos ergonómicos. Una buena silla ayuda a evitar dolores de espalda en sesiones largas." },
];

const CardItem: React.FC<{ post: typeof blogsData[0] }> = ({ post }) => (
    <div className="col-md-4">
        <div className="card bg-dark text-white border-light h-100">
            <img src={post.image} className="card-img-top" alt={post.title} />
            <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.summary}</p>
                <button 
                    className="btn btn-levelup" 
                    data-bs-toggle="modal" 
                    data-bs-target={`#${post.modalId}`}
                >
                    Leer más
                </button>
            </div>
        </div>
    </div>
);

const ArticleModal: React.FC<{ id: string, title: string, content: string }> = ({ id, title, content }) => (
    <div className="modal fade" id={id} tabIndex={-1}>
        <div className="modal-dialog modal-lg">
            <div className="modal-content bg-dark text-white">
                <div className="modal-header">
                    <h5 className="modal-title">{title}</h5>
                    <button className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <p>{content}</p>
                </div>
            </div>
        </div>
    </div>
);
return (
  <>
      <header className="blog-header pt-5" style={{ background: '#1e1e1e', padding: '50px 0' }}>
          <div className="container text-center">
              <h1>📰 Blogs y Noticias Gamer</h1>
              <p className="lead">Entérate de las últimas novedades, consejos y guías para mejorar tu experiencia de juego</p>
          </div>
      </header>

      <section className="container my-5">
          <h2 className="text-primary text-center mb-4">🚀 Últimas Noticias</h2>
          <div className="row g-4">
              {blogsData.map(post => <CardItem key={post.id} post={post} />)}
          </div>
      </section>

      <section className="container my-5">
          <h2 className="text-primary text-center mb-4">🎯 Consejos y Guías</h2>
          <div className="row g-4">
              {guidesData.map(post => <CardItem key={post.id} post={post} />)}
          </div>
      </section>

      {[...blogsData, ...guidesData].map(post => (
          <ArticleModal 
              key={post.id} 
              id={post.modalId} 
              title={post.title} 
              content={post.content} 
          />
      ))}
  </>
);
}
