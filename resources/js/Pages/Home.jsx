import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"

const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];

function Home({ title }) {

    const sampleCode = `
    function greet(name) {
        return "Hello, " + name;
    }
    console.log(greet("World"));`

    return (
    <>
    {sections.map((sec) => (
        <section id={sec.id} key={sec.id} className="content-template scroll-mt-20">
            <h2 className="content-title">{sec.title}</h2>
            <div className="content-card">
                <p className="content-text">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam quaerat quos animi, cum modi ratione maiores, nisi nihil exercitationem distinctio suscipit perspiciatis cumque! Expedita ullam est repudiandae minima. Fuga, ipsam.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, laborum? Dolorum illo placeat et laborum dolor, quidem voluptate obcaecati, quis iure ipsum natus est quasi voluptas magni nulla! Aut, placeat.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto consectetur eius, repellat, hic exercitationem unde natus esse labore aliquid perferendis est eligendi accusamus recusandae repellendus assumenda voluptas totam sit? Repellat!
                </p>
                <CodeBlock code={sampleCode} language="javascript" />
                <p className="content-text">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam quaerat quos animi, cum modi ratione maiores, nisi nihil exercitationem distinctio suscipit perspiciatis cumque! Expedita ullam est repudiandae minima. Fuga, ipsam.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, laborum? Dolorum illo placeat et laborum dolor, quidem voluptate obcaecati, quis iure ipsum natus est quasi voluptas magni nulla! Aut, placeat.
                </p>
                <CodeBlock code={sampleCode} language="javascript" />
            </div> 
        </section>
    ))}
    </>
    )
}

Home.layout = page => <Layout children={page} title="Home" />

export default Home 