import "./App.css";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabaseClient";
import Auth from "./Auth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
import Theme from "./components/Theme.jsx";
import { fetchProfile } from "./profile";
import { getStoredTheme, resetTheme, setTheme } from "./theme";

function App() {
  const [session, setSession] = useState(null);
  console.log("Session in App.jsx:", session);
  const [todos, setTodos] = useState([]);
  console.log("Todos in App.jsx:", todos);
  useEffect(() => {
    let ignore = false;

    async function loadSessionTheme(nextSession) {
      if (!nextSession) {
        setTheme(getStoredTheme());
        return;
      }

      const { data, error } = await fetchProfile(nextSession, "theme");
      if (!ignore) {
        if (error) {
          console.warn(error);
        } else {
          setTheme(data?.theme || "light-dark");
        }
      }
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      loadSessionTheme(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      if (event === "SIGNED_OUT") {
        resetTheme();
      } else {
        loadSessionTheme(nextSession);
      }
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

  return (
    <div className="container">
      {!session ? (
        <Auth />
      ) : (
        <div className="app-ui">
          {/* <Header key={session.user.id} session={session} /> */}
          <Header />
          {/* <p>
            Welcome, {session.user.email}!
          </p> */}
          <TodoInput
            session={session}
            todos={todos}
            setTodos={setTodos}
            fetchTodos={fetchTodos}
          />
          <TodoList
            todos={todos}
            setTodos={setTodos}
            fetchTodos={fetchTodos}
            session={session}
          />
          <form className="theme-form">
            <Theme session={session} />
          </form>
          <Footer key={session.user.id} session={session} />
        </div>
      )}
    </div>
  );
}

export default App;
