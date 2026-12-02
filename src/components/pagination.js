import { getPages } from "../lib/utils.js";

export const initPagination = (
    { pages, fromRow, toRow, totalRows },
    createPage
) => {
    const pageTemplate = pages.firstElementChild.cloneNode(true);
    pages.firstElementChild.remove();

    return (data, state, action) => {
        const rowsPerPage = state.rowsPerPage;
        const pageCount = Math.ceil(data.length / rowsPerPage);

        let page = state.page;

        if (action) {
            switch (action.name) {
                case 'prev':
                    page--;
                    break;

                case 'next':
                    page++;
                    break;

                case 'first':
                    page = 1;
                    break;

                case 'last':
                    page = pageCount;
                    break;
            }
        }

        page = Math.max(1, Math.min(page, pageCount));

        const visiblePages = getPages(page, pageCount, 5);

        const buttons = visiblePages.map(pageNumber => {
            const el = pageTemplate.cloneNode(true);

            return createPage(
                el,
                pageNumber,
                pageNumber === page
            );
        });

        pages.replaceChildren(...buttons);

        const skip = (page - 1) * rowsPerPage;

        fromRow.textContent = data.length ? skip + 1 : 0;
        toRow.textContent = Math.min(
            skip + rowsPerPage,
            data.length
        );

        totalRows.textContent = data.length;

        return data.slice(skip, skip + rowsPerPage);
    };
};