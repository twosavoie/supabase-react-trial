import "./App.css";
import { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "./supabaseClient";
import ThemeProvider from "./ThemeProvider";
import Auth from "./Auth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
import Theme from "./components/Theme.jsx";
import { getProfile } from "./profileService.js";

function App() {
  const [session, setSession] = useState(undefined);
  const [todos, setTodos] = useState([]);
  const [profile, setProfile] = useState(null);
  const profileRequest = useRef(null);
  const userId = session?.user?.id;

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
  useEffect(() => {
    if (!userId) return;
    let ignore = false;
    const request = { userId, updated: false };
    profileRequest.current = request;

    getProfile(userId, "motivation").then(({ data, error }) => {
      if (ignore) return;
      if (error) {
        console.error("Error fetching profile:", error);
      } else if (!request.updated) {
        setProfile({ userId, motivation: data?.motivation });
      }
    });

    return () => {
      ignore = true;
      if (profileRequest.current === request) profileRequest.current = null;
    };
  }, [userId]);

  function handleMotivationChange(motivation) {
    if (profileRequest.current?.userId !== userId) return;
    profileRequest.current.updated = true;
    setProfile({ userId, motivation });
  }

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
          <div className="app-ui">
            <Header />
            <TodoInput
              session={session}
              todos={todos}
              setTodos={setTodos}
              fetchTodos={fetchTodos}
            />
            {profile?.userId === userId && profile.motivation && (
              <p className="motivation-stmt">{profile.motivation}</p>
            )}
            <TodoList
              todos={todos}
              setTodos={setTodos}
              fetchTodos={fetchTodos}
              session={session}
            />
            <form className="theme-form">
              <Theme />
            </form>
            <Footer
              key={session.user.id}
              session={session}
              onMotivationChange={handleMotivationChange}
            />
          </div>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
