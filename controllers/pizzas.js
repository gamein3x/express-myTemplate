import menu from "../data/menu.js";

function index (request, response) {
    response.json(menu);
};

function show(request, response) {
    const { id } = request.params;

    const realId = Number(id);

    const pizzaFound = menu.find(pizza => {});

    if (isNaN(realId)) {
        response.status(404)
            .json({
                error: 'Parametro "id" deve essere un numero.',
                results: null
            });
        return;
    }

    if (realId <= 0) {
        response.status(404)
            .json({
                error: 'Parametro "id" negativo o 0.',
                results: null
            });
        return;
    }

    if (pizzaFound === undefined) {
        response.status(404)
            .json({
                error: 'Elemento non trovato.',
                results: null
            })
    }
    

    menu.find();

};

function create(request, response) {
    response.status(404)
        .json({
            error: 'Qualche deficiente si è dimenticato di sostituire questa risposta, scusa',
            results: null
        })
}

export { index, show, create };