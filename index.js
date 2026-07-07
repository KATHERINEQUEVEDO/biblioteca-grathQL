const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');

const { autores, libros } = require('./data');
const typeDefs = `#graphql

type Autor{
    id: ID!
    nombre: String!
    libros: [Libro]
}

type Libro{
    id: ID!
    titulo: String!
    autor: Autor
}

type Query{

    autores:[Autor]

    libros:[Libro]

    libro(id:ID!):Libro

    librosPorAutor(autorId:ID!):[Libro]

}
`;
const resolvers = {

Query:{

autores:()=>autores,

libros:()=>libros,

libro:(parent,args)=>{

return libros.find(libro=>libro.id===args.id);

},

librosPorAutor:(parent,args)=>{

return libros.filter(libro=>libro.autorId===args.autorId);

}

},

Autor:{

libros:(parent)=>{

return libros.filter(libro=>libro.autorId===parent.id);

}

},

Libro:{

autor:(parent)=>{

return autores.find(autor=>autor.id===parent.autorId);

}

}

};
async function startServer(){

const server=new ApolloServer({

typeDefs,
resolvers

});

const {url}=await startStandaloneServer(server,{
listen:{port:4000}
});

console.log(`Servidor listo en ${url}`);

}

startServer();