import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Container,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import type { Category, Product, Tag } from "./types";

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export default function App() {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<number | "">("");
  const [tagIds, setTagIds] = useState<number[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      getJson<Category[]>("/api/categories/"),
      getJson<Tag[]>("/api/tags/"),
      getJson<Product[]>("/api/products/"),
    ])
      .then(([categories, tags, products]) => {
        setCategories(categories);
        setTags(tags);
        setProducts(products);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleSearch() {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (categoryId !== "") params.set("category", String(categoryId));
    tagIds.forEach((id) => params.append("tags", String(id)));

    setLoading(true);
    setError("");

    getJson<Product[]>(`/api/products/?${params}`)
      .then(setProducts)
      .catch((err: Error) => {
        setProducts([]);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }

  return (
    <Container component="main" maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Restaurant Inventory
      </Typography>

      <Stack
        component="form"
        onSubmit={(event) => {
          event.preventDefault();
          handleSearch();
        }}
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 2 }}
      >
        <TextField
          select
          label="Category"
          value={categoryId}
          onChange={(event) =>
            setCategoryId(event.target.value === "" ? "" : Number(event.target.value))
          }
          fullWidth
        >
          <MenuItem value="">All categories</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Tags"
          value={tagIds}
          onChange={(event) => setTagIds(event.target.value as unknown as number[])}
          slotProps={{
            select: {
              multiple: true,
              renderValue: (selected) =>
                tags
                  .filter((tag) => (selected as number[]).includes(tag.id))
                  .map((tag) => tag.name)
                  .join(", "),
            },
          }}
          fullWidth
        >
          {tags.map((tag) => (
            <MenuItem key={tag.id} value={tag.id}>
              {tag.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Search by Description"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          fullWidth
        />

        <Button type="submit" variant="contained" loading={loading}>
          Filter
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Tags</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.description}</TableCell>
              <TableCell>{product.category.name}</TableCell>
              <TableCell>{product.tags.map((tag) => tag.name).join(", ")}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
}
