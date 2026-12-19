import "./App.css";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabaseClient";
import ThemeProvider from "./ThemeProvider";
import MotivationProvider from "./MotivationProvider";
import Auth from "./Auth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
import Motivation from "./components/Motivation.jsx";
import Theme from "./components/Theme.jsx";

function App() {
  const [session, setSession] = useState(undefined);
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    let ignore = false;

    supabase.auth.getSession().then(({ data, error }) => {
      if (ignore) return;
      if (error) {
        console.error("Error restoring session:", error);
        setSession(null);
        return;
      }
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!ignore) setSession(session);
    });

    return () => {
      ignore = true;
      subscription.unsubscribe();
    };
  }, []);

  const fetchTodos = useCallback(async () => {
    if (!session) return;
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .eq("user_id", session.user.id)
      .order("due_date", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: true });
    if (error) {
      console.error("Error fetching todos:", error);
      return;
    }

    const deferDateDue = data.filter(
      (item) =>
        item.defer && item.defer_date && new Date(item.defer_date) < new Date(),
    );
    const updatedDueTodos = await Promise.all(
      deferDateDue.map(async (item) => {
        const { error: updateError } = await supabase
          .from("todos")
          .update({ defer: false })
          .eq("id", item.id);

        if (updateError) {
          console.error("Error updating deferred todo:", updateError);
          return item;
        }

        return { ...item, defer: false };
      }),
    );
    const updatedTodosById = new Map(
      updatedDueTodos.map((item) => [item.id, item]),
    );
    setTodos(data.map((item) => updatedTodosById.get(item.id) ?? item));
  }, [session]); // Only re-create if session changes
  if (session === undefined) {
    return (
      <div className="container loading-screen" aria-busy="true">
        <p role="status">Pebli</p>
      </div>
    );
  }

  return (
    <ThemeProvider session={session}>
      <div className="container">
        {!session ? (
          <Auth />
        ) : (
          <MotivationProvider key={session.user.id} userId={session.user.id}>
            <div className="app-ui">
              <Header />
              <Motivation />
              <TodoInput
                session={session}
                todos={todos}
                setTodos={setTodos}
                fetchTodos={fetchTodos}
              />
              {/* <Motivation /> */}
              <TodoList
                todos={todos}
                setTodos={setTodos}
                fetchTodos={fetchTodos}
                session={session}
              />
              <form className="theme-form">
                <Theme />
              </form>
              <Footer key={session.user.id} session={session} />
            </div>
          </MotivationProvider>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
