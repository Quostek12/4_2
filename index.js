'use strict';

const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

let categories = ['funnyJoke', 'lameJoke'];
let funnyJoke = [
  {
    'joke': 'Dlaczego komputer poszedł do lekarza?',
    'response': 'Bo złapał wirusa!'
  },
  {
    'joke': 'Dlaczego komputer nie może być głodny?',
    'response': 'Bo ma pełen dysk!'
  },
  {
    'joke': 'Co mówi jeden bit do drugiego?',
    'response': '„Trzymaj się, zaraz się przestawiamy!”'
  }
];
let lameJoke = [
  {
    'joke': 'Dlaczego programiści preferują noc?',
    'response': 'Bo w nocy jest mniej bugów do łapania!'
  },
  {
    'joke': 'Jak nazywa się bardzo szybki programista?',
    'response': 'Błyskawiczny kompilator!'
  }
];



app.get('/jokebook/category', (req, res) =>  {
    res.json({
        "categories": categories
    })
});

app.get('/jokebook/joke/:category', (req, res) =>  {
    const category = req.params.category
    const joke = funnyJoke[Math.floor(Math.random() * funnyJoke.length)]
    !categories.find(el => el === category) ? 
    res.json({
        "error": `no jokes for category ${category}`
    }) 
    :
    res.json(joke)
});

app.get('/jokebook/joke/:category/:id', (req, res) =>  {
    const category = req.params.category
    const id = Number(req.params.id) + 1
    if (!categories.find(el => el === category)) {
        res.json({
            "error": `no jokes for category ${category}`
        })
    } else {
        let joke;
        try {
            joke = category === 'funnyJoke' ? funnyJoke[id] : lameJoke[id]
            if (!joke) {
                res.json({
                    "error": `no joke with id ${id} for category ${category}`
                })
            } else {
                res.json(joke)
            }
        } catch (error) {
            res.json({
                "error": `no joke with id ${id} for category ${category}`
            })
        }
    }
});

app.post('/jokebook/joke/:category', (req, res) =>  {
    const joke = req.body
    const response = req.params.response
    const category = req.params.category
    if (!categories.find(el => el === category)) {
        res.json({
            "error": `category ${category} does not exist`
        })
    } else {
        let newJoke = {
            'joke': joke,
            'response': response
        }
        category === 'funnyJoke' ? funnyJoke.push(newJoke) : lameJoke.push(newJoke)
    };
});




const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});