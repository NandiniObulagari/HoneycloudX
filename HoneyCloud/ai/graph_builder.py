import networkx as nx

def build_attack_graph(df):
    G = nx.Graph()

    for _, row in df.iterrows():
        G.add_edge(row["ip"], row["attack"])

    return G