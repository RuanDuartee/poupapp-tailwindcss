import { Accounts } from "./Components/Accounts";
import { Aside } from "./Components/Aside";
import Card from "./Components/Card";
import { Container } from "./Components/Container";
import { DailyBudget } from "./Components/DailyBudget";
import { Main } from "./Components/Main";
import { SavingsStatus } from "./Components/SavingsStatus";
import { SearchInput } from "./Components/SearchInput";
import { Transactions } from "./Components/Transactions";
import { Typograph } from "./Components/Typograph";

function App() {
  return (
    <div className="bg-neutral-background min-h-screen">
      <Container>
        <Aside />
        <Main>
          <SearchInput name="q"></SearchInput>
          <div>
            <Typograph variant={"h1"}>Olá, Ruan!</Typograph>
            <Typograph variant={"body"}>
              Veja como estão suas finanças hoje.
            </Typograph>
          </div>
          <section className="grid grid-cols-2 items-stretch gap-6">
            <Card>
              <Card.Header>Orçamento diário disponível:</Card.Header>
              <Card.Body>
                <DailyBudget value={42} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Progresso da meta financeira</Card.Header>
              <Card.Body>
                <SavingsStatus percent={42} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Movimentação financeira</Card.Header>
              <Card.Body>
                <Transactions />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Minhas contas</Card.Header>
              <Card.Body>
                <Accounts />
              </Card.Body>
            </Card>
          </section>
        </Main>
      </Container>
    </div>
  );
}

export default App;
