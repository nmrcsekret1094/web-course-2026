
(() => {
    const Model = (() => {
        const posts = [];
        const limit = 10;
        let offset = 0;
        let loading = false;
        let hasMore = true;

        const loadPosts = async () => {
            if (loading || !hasMore) {
                return false;
            }

            loading = true;

            try {
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?_start=${offset}&_limit=${limit}`
                );

                if (!response.ok) {
                    throw new Error("Не удалось загрузить посты");
                }

                const data = await response.json();

                posts.push(...data);
                offset += data.length;
                hasMore = data.length === limit;

                return true;
            } catch (error) {
                throw error;
            } finally {
                loading = false;
            }
        };

        const getPosts = (query = "") => {
            return posts.filter(post =>
                post.title.toLowerCase().includes(query.toLowerCase())
            );
        };

        const isLoading = () => loading;
        const hasMorePosts = () => hasMore;

        return {
            loadPosts,
            getPosts,
            isLoading,
            hasMorePosts
        };
    })();

    const View = (() => {
        const postsContainer = document.querySelector("#posts");
        const status = document.querySelector("#status");
        const search = document.querySelector("#search");
        const retry = document.querySelector("#retry");

        const renderPosts = posts => {
            postsContainer.replaceChildren();

            posts.forEach(post => {
                const card = document.createElement("article");
                card.className = "post";

                const title = document.createElement("h2");
                title.textContent = post.title;

                const body = document.createElement("p");
                body.textContent = post.body;

                const author = document.createElement("span");
                author.textContent = `Автор: ${post.userId}`;

                card.append(title, body, author);
                postsContainer.append(card);
            });
        };

        const showStatus = message => {
            status.textContent = message;
        };

        const showRetry = visible => {
            retry.hidden = !visible;
        };

        const getSearchValue = () => search.value;

        const onSearch = callback => {
            search.addEventListener("input", callback);
        };

        const onRetry = callback => {
            retry.addEventListener("click", callback);
        };

        return {
            renderPosts,
            showStatus,
            showRetry,
            getSearchValue,
            onSearch,
            onRetry
        };
    })();

    const Controller = (() => {
        let query = "";
        let debounceTimer;

        const render = () => {
            View.renderPosts(Model.getPosts(query));
        };

        const load = async () => {
            if (Model.isLoading()) {
                return;
            }

            View.showRetry(false);

            if (!Model.hasMorePosts()) {
                View.showStatus("Больше постов нет");
                return;
            }

            View.showStatus("Загрузка…");

            try {
                await Model.loadPosts();
                render();

                View.showStatus(
                    Model.hasMorePosts()
                        ? ""
                        : "Больше постов нет"
                );
            } catch {
                View.showStatus(
                    "Ошибка загрузки. Проверьте подключение к интернету."
                );
                View.showRetry(true);
            }
        };

        const handleScroll = () => {
            const distance =
                document.documentElement.scrollHeight -
                window.innerHeight -
                window.scrollY;

            if (distance < 200) {
                load();
            }
        };

        const handleSearch = () => {
            clearTimeout(debounceTimer);

            debounceTimer = setTimeout(() => {
                query = View.getSearchValue().trim();
                render();
            }, 300);
        };

        const init = () => {
            View.onSearch(handleSearch);
            View.onRetry(load);
            window.addEventListener("scroll", handleScroll);
            load();
        };

        return { init };
    })();

    Controller.init();
})();
