import Button from "@mui/material/Button";
import { Box, Container } from "@mui/system";
import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(() => {

    return Number(localStorage.getItem("count")) || 0;

  });

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);
  
  return (
    <>
      <section className="counter_div">
        <Container maxWidth="xl" className="height-100 container">
          
            <h1>Counter App</h1>
            <Box
               display="flex"
              // flexDirection="row"
              // justifyContent="center"
              // alignItems="center"
              // height="100%"
            >
              <Button
                onClick={increment}
                variant="contained"
                className="button"
              >
                +
              </Button>
              <div className="n_div"> {count}</div>

              <Button
                onClick={decrement}
                variant="contained"
                className="button"
              >
                -
              </Button>
              <Button onClick={reset} variant="contained" className="button">
                Reset
              </Button>
            
          </Box>
        </Container>
      </section>
    </>
  );
}

export default App;
