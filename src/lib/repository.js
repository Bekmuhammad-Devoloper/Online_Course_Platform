import fs from "node:fs/promises";

class Repository {
    #dir;
    constructor(dir) {
        this.#dir = dir;
    }

    async read() {
        try {
            const raw = await fs.readFile(this.#dir, "utf-8");
            if (!raw || raw.trim() === "") {
                return [];
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            if (error.code === "ENOENT") {
                await fs.writeFile(this.#dir, "[]", "utf-8");
                return [];
            }
            console.error(`Error reading ${this.#dir}:`, error.message);
            return [];
        }
    }

    async write(data) {
        if (!Array.isArray(data)) {
            throw new Error("Data must be an array");
        }
        await fs.writeFile(this.#dir, JSON.stringify(data, null, 2), "utf-8");
    }

    async writeNewData(data) {
        const allData = await this.read();
        if (!Array.isArray(allData)) {
            throw new Error("Data corruption: file does not contain an array");
        }
        allData.push(data);
        await this.write(allData);
    }
}

export { Repository };