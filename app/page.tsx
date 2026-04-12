import GitHubSearch from "./components/GitHubSearch";


export default function Home() {

  return (
    <main className="flex flex-col min-w-150 m-auto justify-center items-center min-h-screen">
      {/* <Counter startingCount={0} /> */}
      <GitHubSearch />
    </main>
  );
}